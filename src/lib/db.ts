import { Pool } from "pg";
import crypto from "crypto";
import fs from "fs/promises";
import path from "path";

export type UserRole = "admin" | "staff" | "student";
export type RegistrationStatus = "new" | "contacted" | "enrolled" | "archived";

export interface SafeUser {
  id: number;
  email: string;
  full_name: string;
  phone: string;
  role: UserRole;
  is_active: boolean;
  last_login_at: string | null;
  created_at: string;
  updated_at: string;
}

export interface UserWithPassword extends SafeUser {
  password_hash: string;
}

export interface SessionRecord {
  id: number;
  token_hash: string;
  user_id: number;
  user_agent: string;
  ip_address: string;
  expires_at: string;
  created_at: string;
}

export interface AuditLogRecord {
  id: number;
  actor_user_id: number | null;
  actor_email: string;
  action: string;
  target: string;
  detail: string;
  created_at: string;
}

export interface RegistrationRecord {
  id: number;
  full_name: string;
  phone: string;
  grade: string;
  goal: string;
  source_label: string;
  page_path: string;
  user_agent: string;
  ip_address: string;
  user_id: number | null;
  status: RegistrationStatus;
  assigned_note: string;
  created_at: string;
}

export interface NewsletterRecord {
  id: number;
  email: string;
  page_path: string;
  user_agent: string;
  ip_address: string;
  created_at: string;
}

export interface VibecodeIdeaRecord {
  id: number;
  idea: string;
  lang: string;
  page_path: string;
  user_agent: string;
  ip_address: string;
  user_id: number | null;
  created_at: string;
}

const globalForDb = globalThis as unknown as {
  pgPool?: Pool;
  dbInitialized?: Promise<void>;
};

export function isPostgresConfigured(): boolean {
  return Boolean(process.env.DATABASE_URL);
}

function getPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;

  if (!globalForDb.pgPool) {
    const needsSsl =
      !connectionString.includes("sslmode=disable") &&
      (connectionString.includes("sslmode=require") ||
        (!connectionString.includes(".railway.internal") &&
          !connectionString.includes("localhost") &&
          !connectionString.includes("127.0.0.1")));

    globalForDb.pgPool = new Pool({
      connectionString,
      ssl: needsSsl ? { rejectUnauthorized: false } : false,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 10000,
    });
  }
  return globalForDb.pgPool;
}

function hashPasswordRaw(password: string): string {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt:${salt}:${hash}`;
}

async function ensureSchema(pool: Pool): Promise<void> {
  if (!globalForDb.dbInitialized) {
    globalForDb.dbInitialized = (async () => {
      await pool.query(`
        CREATE TABLE IF NOT EXISTS users (
          id SERIAL PRIMARY KEY,
          email TEXT NOT NULL UNIQUE,
          full_name TEXT NOT NULL,
          phone TEXT NOT NULL DEFAULT '',
          password_hash TEXT NOT NULL,
          role TEXT NOT NULL DEFAULT 'student',
          is_active BOOLEAN NOT NULL DEFAULT TRUE,
          last_login_at TIMESTAMPTZ,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS sessions (
          id SERIAL PRIMARY KEY,
          token_hash TEXT NOT NULL UNIQUE,
          user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
          user_agent TEXT NOT NULL DEFAULT '',
          ip_address TEXT NOT NULL DEFAULT '',
          expires_at TIMESTAMPTZ NOT NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS audit_logs (
          id SERIAL PRIMARY KEY,
          actor_user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
          actor_email TEXT NOT NULL DEFAULT '',
          action TEXT NOT NULL,
          target TEXT NOT NULL DEFAULT '',
          detail TEXT NOT NULL DEFAULT '',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS registrations (
          id SERIAL PRIMARY KEY,
          full_name TEXT NOT NULL,
          phone TEXT NOT NULL,
          grade TEXT NOT NULL DEFAULT '',
          goal TEXT NOT NULL DEFAULT '',
          source_label TEXT NOT NULL DEFAULT '',
          page_path TEXT NOT NULL DEFAULT '',
          user_agent TEXT NOT NULL DEFAULT '',
          ip_address TEXT NOT NULL DEFAULT '',
          user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
          status TEXT NOT NULL DEFAULT 'new',
          assigned_note TEXT NOT NULL DEFAULT '',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
          id SERIAL PRIMARY KEY,
          email TEXT NOT NULL,
          page_path TEXT NOT NULL DEFAULT '',
          user_agent TEXT NOT NULL DEFAULT '',
          ip_address TEXT NOT NULL DEFAULT '',
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        CREATE TABLE IF NOT EXISTS vibecode_ideas (
          id SERIAL PRIMARY KEY,
          idea TEXT NOT NULL,
          lang TEXT NOT NULL DEFAULT 'VIE',
          page_path TEXT NOT NULL DEFAULT '',
          user_agent TEXT NOT NULL DEFAULT '',
          ip_address TEXT NOT NULL DEFAULT '',
          user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );

        ALTER TABLE registrations ADD COLUMN IF NOT EXISTS user_id INTEGER REFERENCES users(id) ON DELETE SET NULL;
        ALTER TABLE registrations ADD COLUMN IF NOT EXISTS status TEXT NOT NULL DEFAULT 'new';
        ALTER TABLE registrations ADD COLUMN IF NOT EXISTS assigned_note TEXT NOT NULL DEFAULT '';
        ALTER TABLE vibecode_ideas ADD COLUMN IF NOT EXISTS user_id INTEGER REFERENCES users(id) ON DELETE SET NULL;

        CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
        CREATE INDEX IF NOT EXISTS idx_sessions_token_hash ON sessions(token_hash);
        CREATE INDEX IF NOT EXISTS idx_sessions_user_id ON sessions(user_id);
        CREATE INDEX IF NOT EXISTS idx_sessions_expires_at ON sessions(expires_at);
        CREATE INDEX IF NOT EXISTS idx_audit_logs_created_at ON audit_logs(created_at DESC);
      `);

      // Optional env-based initial admin bootstrap
      const envAdminEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
      const envAdminPass = (process.env.ADMIN_PASSWORD || "").trim();
      if (envAdminEmail && envAdminPass) {
        const { rows } = await pool.query<{ count: string }>(
          `SELECT COUNT(*)::text AS count FROM users WHERE role = 'admin'`
        );
        if (Number(rows[0]?.count || "0") === 0) {
          await pool.query(
            `INSERT INTO users (email, full_name, phone, password_hash, role, is_active)
             VALUES ($1, $2, '', $3, 'admin', TRUE)
             ON CONFLICT (email) DO NOTHING`,
            [envAdminEmail, "Quản trị viên DingDongTech", hashPasswordRaw(envAdminPass)]
          );
        }
      }
    })().catch((err) => {
      globalForDb.dbInitialized = undefined;
      throw err;
    });
  }
  await globalForDb.dbInitialized;
}

// Local JSON file fallback (only used if DATABASE_URL is not configured locally)
const LOCAL_FILE = path.join(process.cwd(), "data", "submissions.json");

interface LocalStore {
  users: UserWithPassword[];
  sessions: SessionRecord[];
  audit_logs: AuditLogRecord[];
  registrations: RegistrationRecord[];
  newsletter_subscriptions: NewsletterRecord[];
  vibecode_ideas: VibecodeIdeaRecord[];
}

async function readLocalStore(): Promise<LocalStore> {
  try {
    const raw = await fs.readFile(LOCAL_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<LocalStore>;
    const users = parsed.users || [];

    // Support env bootstrap in local fallback too
    const envAdminEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
    const envAdminPass = (process.env.ADMIN_PASSWORD || "").trim();
    if (
      envAdminEmail &&
      envAdminPass &&
      !users.some((u) => u.role === "admin") &&
      !users.some((u) => u.email === envAdminEmail)
    ) {
      const now = new Date().toISOString();
      users.push({
        id: (users[0]?.id || 0) + users.length + 1,
        email: envAdminEmail,
        full_name: "Quản trị viên DingDongTech",
        phone: "",
        password_hash: hashPasswordRaw(envAdminPass),
        role: "admin",
        is_active: true,
        last_login_at: null,
        created_at: now,
        updated_at: now,
      });
    }

    return {
      users,
      sessions: parsed.sessions || [],
      audit_logs: parsed.audit_logs || [],
      registrations: (parsed.registrations || []).map((r) => ({
        ...r,
        user_id: r.user_id ?? null,
        status: r.status || "new",
        assigned_note: r.assigned_note || "",
      })),
      newsletter_subscriptions: parsed.newsletter_subscriptions || [],
      vibecode_ideas: (parsed.vibecode_ideas || []).map((v) => ({
        ...v,
        user_id: v.user_id ?? null,
      })),
    };
  } catch {
    const users: UserWithPassword[] = [];
    const envAdminEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();
    const envAdminPass = (process.env.ADMIN_PASSWORD || "").trim();
    if (envAdminEmail && envAdminPass) {
      const now = new Date().toISOString();
      users.push({
        id: 1,
        email: envAdminEmail,
        full_name: "Quản trị viên DingDongTech",
        phone: "",
        password_hash: hashPasswordRaw(envAdminPass),
        role: "admin",
        is_active: true,
        last_login_at: null,
        created_at: now,
        updated_at: now,
      });
    }
    return {
      users,
      sessions: [],
      audit_logs: [],
      registrations: [],
      newsletter_subscriptions: [],
      vibecode_ideas: [],
    };
  }
}

async function writeLocalStore(store: LocalStore): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, JSON.stringify(store, null, 2), "utf8");
}

function nextId(items: { id: number }[]): number {
  return items.reduce((max, item) => (item.id > max ? item.id : max), 0) + 1;
}

export function toSafeUser(user: UserWithPassword): SafeUser {
  const { password_hash: _ignored, ...safe } = user;
  void _ignored;
  return safe;
}

// ---------- USERS & AUTH ----------

export async function countAdmins(): Promise<number> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const res = await pool.query<{ count: string }>(
      `SELECT COUNT(*)::text AS count FROM users WHERE role = 'admin'`
    );
    return Number(res.rows[0]?.count || "0");
  }
  const store = await readLocalStore();
  return store.users.filter((u) => u.role === "admin").length;
}

export async function findUserByEmail(email: string): Promise<UserWithPassword | null> {
  const normalized = email.trim().toLowerCase();
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const res = await pool.query<UserWithPassword>(
      `SELECT id, email, full_name, phone, password_hash, role, is_active, last_login_at, created_at, updated_at
       FROM users WHERE email = $1 LIMIT 1`,
      [normalized]
    );
    return res.rows[0] || null;
  }
  const store = await readLocalStore();
  return store.users.find((u) => u.email.toLowerCase() === normalized) || null;
}

export async function findUserById(id: number): Promise<UserWithPassword | null> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const res = await pool.query<UserWithPassword>(
      `SELECT id, email, full_name, phone, password_hash, role, is_active, last_login_at, created_at, updated_at
       FROM users WHERE id = $1 LIMIT 1`,
      [id]
    );
    return res.rows[0] || null;
  }
  const store = await readLocalStore();
  return store.users.find((u) => u.id === id) || null;
}

export async function createUser(input: {
  email: string;
  fullName: string;
  phone?: string;
  passwordHash: string;
  role: UserRole;
  isActive?: boolean;
}): Promise<SafeUser> {
  const normalizedEmail = input.email.trim().toLowerCase();
  const fullName = input.fullName.trim();
  const phone = (input.phone || "").trim();
  const isActive = input.isActive ?? true;

  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const res = await pool.query<SafeUser>(
      `INSERT INTO users (email, full_name, phone, password_hash, role, is_active)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, email, full_name, phone, role, is_active, last_login_at, created_at, updated_at`,
      [normalizedEmail, fullName, phone, input.passwordHash, input.role, isActive]
    );
    return res.rows[0];
  }

  const store = await readLocalStore();
  if (store.users.some((u) => u.email.toLowerCase() === normalizedEmail)) {
    throw new Error("EMAIL_EXISTS");
  }
  const now = new Date().toISOString();
  const newUser: UserWithPassword = {
    id: nextId(store.users),
    email: normalizedEmail,
    full_name: fullName,
    phone,
    password_hash: input.passwordHash,
    role: input.role,
    is_active: isActive,
    last_login_at: null,
    created_at: now,
    updated_at: now,
  };
  store.users.unshift(newUser);
  await writeLocalStore(store);
  return toSafeUser(newUser);
}

export async function listAllUsers(): Promise<
  (SafeUser & { active_sessions: number })[]
> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const res = await pool.query<SafeUser & { active_sessions: string }>(
      `SELECT u.id, u.email, u.full_name, u.phone, u.role, u.is_active,
              u.last_login_at, u.created_at, u.updated_at,
              COUNT(s.id) FILTER (WHERE s.expires_at > NOW())::text AS active_sessions
       FROM users u
       LEFT JOIN sessions s ON s.user_id = u.id
       GROUP BY u.id
       ORDER BY u.created_at DESC`
    );
    return res.rows.map((r) => ({
      ...r,
      active_sessions: Number(r.active_sessions || "0"),
    }));
  }

  const store = await readLocalStore();
  const now = Date.now();
  return [...store.users]
    .sort((a, b) => (a.created_at < b.created_at ? 1 : -1))
    .map((u) => ({
      ...toSafeUser(u),
      active_sessions: store.sessions.filter(
        (s) => s.user_id === u.id && new Date(s.expires_at).getTime() > now
      ).length,
    }));
}

export async function updateUserById(
  id: number,
  patch: {
    fullName?: string;
    phone?: string;
    role?: UserRole;
    isActive?: boolean;
    passwordHash?: string;
  }
): Promise<SafeUser | null> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const existing = await findUserById(id);
    if (!existing) return null;

    const res = await pool.query<SafeUser>(
      `UPDATE users
       SET full_name = $1,
           phone = $2,
           role = $3,
           is_active = $4,
           password_hash = $5,
           updated_at = NOW()
       WHERE id = $6
       RETURNING id, email, full_name, phone, role, is_active, last_login_at, created_at, updated_at`,
      [
        patch.fullName !== undefined ? patch.fullName.trim() : existing.full_name,
        patch.phone !== undefined ? patch.phone.trim() : existing.phone,
        patch.role !== undefined ? patch.role : existing.role,
        patch.isActive !== undefined ? patch.isActive : existing.is_active,
        patch.passwordHash !== undefined ? patch.passwordHash : existing.password_hash,
        id,
      ]
    );
    return res.rows[0] || null;
  }

  const store = await readLocalStore();
  const idx = store.users.findIndex((u) => u.id === id);
  if (idx === -1) return null;

  const u = store.users[idx];
  const updated: UserWithPassword = {
    ...u,
    full_name: patch.fullName !== undefined ? patch.fullName.trim() : u.full_name,
    phone: patch.phone !== undefined ? patch.phone.trim() : u.phone,
    role: patch.role !== undefined ? patch.role : u.role,
    is_active: patch.isActive !== undefined ? patch.isActive : u.is_active,
    password_hash: patch.passwordHash !== undefined ? patch.passwordHash : u.password_hash,
    updated_at: new Date().toISOString(),
  };
  store.users[idx] = updated;
  await writeLocalStore(store);
  return toSafeUser(updated);
}

export async function deleteUserById(id: number): Promise<boolean> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const res = await pool.query(`DELETE FROM users WHERE id = $1`, [id]);
    return (res.rowCount || 0) > 0;
  }
  const store = await readLocalStore();
  const before = store.users.length;
  store.users = store.users.filter((u) => u.id !== id);
  store.sessions = store.sessions.filter((s) => s.user_id !== id);
  if (store.users.length === before) return false;
  await writeLocalStore(store);
  return true;
}

export async function touchUserLastLogin(userId: number): Promise<void> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    await pool.query(`UPDATE users SET last_login_at = NOW() WHERE id = $1`, [userId]);
    return;
  }
  const store = await readLocalStore();
  const u = store.users.find((item) => item.id === userId);
  if (u) {
    u.last_login_at = new Date().toISOString();
    await writeLocalStore(store);
  }
}

// ---------- SESSIONS ----------

export async function createSession(input: {
  tokenHash: string;
  userId: number;
  userAgent: string;
  ipAddress: string;
  expiresAt: Date;
}): Promise<SessionRecord> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    // Clean expired sessions opportunistically
    await pool.query(`DELETE FROM sessions WHERE expires_at <= NOW()`).catch(() => {});
    const res = await pool.query<SessionRecord>(
      `INSERT INTO sessions (token_hash, user_id, user_agent, ip_address, expires_at)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, token_hash, user_id, user_agent, ip_address, expires_at, created_at`,
      [input.tokenHash, input.userId, input.userAgent, input.ipAddress, input.expiresAt.toISOString()]
    );
    return res.rows[0];
  }

  const store = await readLocalStore();
  const now = Date.now();
  store.sessions = store.sessions.filter(
    (s) => new Date(s.expires_at).getTime() > now
  );
  const record: SessionRecord = {
    id: nextId(store.sessions),
    token_hash: input.tokenHash,
    user_id: input.userId,
    user_agent: input.userAgent,
    ip_address: input.ipAddress,
    expires_at: input.expiresAt.toISOString(),
    created_at: new Date().toISOString(),
  };
  store.sessions.unshift(record);
  await writeLocalStore(store);
  return record;
}

export async function findUserBySessionTokenHash(
  tokenHash: string
): Promise<SafeUser | null> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const res = await pool.query<SafeUser>(
      `SELECT u.id, u.email, u.full_name, u.phone, u.role, u.is_active,
              u.last_login_at, u.created_at, u.updated_at
       FROM sessions s
       JOIN users u ON u.id = s.user_id
       WHERE s.token_hash = $1
         AND s.expires_at > NOW()
         AND u.is_active = TRUE
       LIMIT 1`,
      [tokenHash]
    );
    return res.rows[0] || null;
  }

  const store = await readLocalStore();
  const now = Date.now();
  const sess = store.sessions.find(
    (s) => s.token_hash === tokenHash && new Date(s.expires_at).getTime() > now
  );
  if (!sess) return null;
  const user = store.users.find((u) => u.id === sess.user_id && u.is_active);
  return user ? toSafeUser(user) : null;
}

export async function deleteSessionByTokenHash(tokenHash: string): Promise<void> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    await pool.query(`DELETE FROM sessions WHERE token_hash = $1`, [tokenHash]);
    return;
  }
  const store = await readLocalStore();
  store.sessions = store.sessions.filter((s) => s.token_hash !== tokenHash);
  await writeLocalStore(store);
}

export async function deleteAllSessionsForUser(userId: number): Promise<void> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    await pool.query(`DELETE FROM sessions WHERE user_id = $1`, [userId]);
    return;
  }
  const store = await readLocalStore();
  store.sessions = store.sessions.filter((s) => s.user_id !== userId);
  await writeLocalStore(store);
}

// ---------- AUDIT LOGS ----------

export async function writeAuditLog(input: {
  actorUserId?: number | null;
  actorEmail?: string;
  action: string;
  target?: string;
  detail?: string;
}): Promise<void> {
  try {
    const pool = getPool();
    if (pool) {
      await ensureSchema(pool);
      await pool.query(
        `INSERT INTO audit_logs (actor_user_id, actor_email, action, target, detail)
         VALUES ($1, $2, $3, $4, $5)`,
        [
          input.actorUserId ?? null,
          input.actorEmail || "",
          input.action,
          input.target || "",
          input.detail || "",
        ]
      );
      return;
    }

    const store = await readLocalStore();
    store.audit_logs.unshift({
      id: nextId(store.audit_logs),
      actor_user_id: input.actorUserId ?? null,
      actor_email: input.actorEmail || "",
      action: input.action,
      target: input.target || "",
      detail: input.detail || "",
      created_at: new Date().toISOString(),
    });
    store.audit_logs = store.audit_logs.slice(0, 500);
    await writeLocalStore(store);
  } catch (err) {
    console.error("Failed to write audit log:", err);
  }
}

export async function listAuditLogs(limit = 50): Promise<AuditLogRecord[]> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const res = await pool.query<AuditLogRecord>(
      `SELECT id, actor_user_id, actor_email, action, target, detail, created_at
       FROM audit_logs ORDER BY created_at DESC LIMIT $1`,
      [limit]
    );
    return res.rows;
  }
  const store = await readLocalStore();
  return store.audit_logs.slice(0, limit);
}

// ---------- SUBMISSIONS ----------

export async function saveRegistration(input: {
  fullName: string;
  phone: string;
  grade: string;
  goal: string;
  sourceLabel: string;
  pagePath: string;
  userAgent: string;
  ipAddress: string;
  userId?: number | null;
}): Promise<RegistrationRecord> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const res = await pool.query<RegistrationRecord>(
      `INSERT INTO registrations (full_name, phone, grade, goal, source_label, page_path, user_agent, ip_address, user_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id, full_name, phone, grade, goal, source_label, page_path, user_agent, ip_address, user_id, status, assigned_note, created_at`,
      [
        input.fullName,
        input.phone,
        input.grade,
        input.goal,
        input.sourceLabel,
        input.pagePath,
        input.userAgent,
        input.ipAddress,
        input.userId ?? null,
      ]
    );
    return res.rows[0];
  }

  const store = await readLocalStore();
  const record: RegistrationRecord = {
    id: nextId(store.registrations),
    full_name: input.fullName,
    phone: input.phone,
    grade: input.grade,
    goal: input.goal,
    source_label: input.sourceLabel,
    page_path: input.pagePath,
    user_agent: input.userAgent,
    ip_address: input.ipAddress,
    user_id: input.userId ?? null,
    status: "new",
    assigned_note: "",
    created_at: new Date().toISOString(),
  };
  store.registrations.unshift(record);
  await writeLocalStore(store);
  return record;
}

export async function updateRegistrationStatus(
  id: number,
  patch: { status?: RegistrationStatus; assignedNote?: string }
): Promise<RegistrationRecord | null> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const existingRes = await pool.query<RegistrationRecord>(
      `SELECT id, full_name, phone, grade, goal, source_label, page_path, user_agent, ip_address, user_id, status, assigned_note, created_at
       FROM registrations WHERE id = $1 LIMIT 1`,
      [id]
    );
    const existing = existingRes.rows[0];
    if (!existing) return null;

    const res = await pool.query<RegistrationRecord>(
      `UPDATE registrations
       SET status = $1, assigned_note = $2
       WHERE id = $3
       RETURNING id, full_name, phone, grade, goal, source_label, page_path, user_agent, ip_address, user_id, status, assigned_note, created_at`,
      [
        patch.status ?? existing.status,
        patch.assignedNote !== undefined ? patch.assignedNote : existing.assigned_note,
        id,
      ]
    );
    return res.rows[0] || null;
  }

  const store = await readLocalStore();
  const idx = store.registrations.findIndex((r) => r.id === id);
  if (idx === -1) return null;
  store.registrations[idx] = {
    ...store.registrations[idx],
    status: patch.status ?? store.registrations[idx].status,
    assigned_note:
      patch.assignedNote !== undefined
        ? patch.assignedNote
        : store.registrations[idx].assigned_note,
  };
  await writeLocalStore(store);
  return store.registrations[idx];
}

export async function saveNewsletter(input: {
  email: string;
  pagePath: string;
  userAgent: string;
  ipAddress: string;
}): Promise<NewsletterRecord> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const res = await pool.query<NewsletterRecord>(
      `INSERT INTO newsletter_subscriptions (email, page_path, user_agent, ip_address)
       VALUES ($1, $2, $3, $4)
       RETURNING id, email, page_path, user_agent, ip_address, created_at`,
      [input.email, input.pagePath, input.userAgent, input.ipAddress]
    );
    return res.rows[0];
  }

  const store = await readLocalStore();
  const record: NewsletterRecord = {
    id: nextId(store.newsletter_subscriptions),
    email: input.email,
    page_path: input.pagePath,
    user_agent: input.userAgent,
    ip_address: input.ipAddress,
    created_at: new Date().toISOString(),
  };
  store.newsletter_subscriptions.unshift(record);
  await writeLocalStore(store);
  return record;
}

export async function saveVibecodeIdea(input: {
  idea: string;
  lang: string;
  pagePath: string;
  userAgent: string;
  ipAddress: string;
  userId?: number | null;
}): Promise<VibecodeIdeaRecord> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const res = await pool.query<VibecodeIdeaRecord>(
      `INSERT INTO vibecode_ideas (idea, lang, page_path, user_agent, ip_address, user_id)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id, idea, lang, page_path, user_agent, ip_address, user_id, created_at`,
      [
        input.idea,
        input.lang,
        input.pagePath,
        input.userAgent,
        input.ipAddress,
        input.userId ?? null,
      ]
    );
    return res.rows[0];
  }

  const store = await readLocalStore();
  const record: VibecodeIdeaRecord = {
    id: nextId(store.vibecode_ideas),
    idea: input.idea,
    lang: input.lang,
    page_path: input.pagePath,
    user_agent: input.userAgent,
    ip_address: input.ipAddress,
    user_id: input.userId ?? null,
    created_at: new Date().toISOString(),
  };
  store.vibecode_ideas.unshift(record);
  await writeLocalStore(store);
  return record;
}

export async function deleteSubmissionRecord(
  type: "registrations" | "newsletter" | "vibecode",
  id: number
): Promise<boolean> {
  const pool = getPool();
  const tableMap = {
    registrations: "registrations",
    newsletter: "newsletter_subscriptions",
    vibecode: "vibecode_ideas",
  } as const;
  const tableName = tableMap[type];

  if (pool) {
    await ensureSchema(pool);
    const res = await pool.query(`DELETE FROM ${tableName} WHERE id = $1`, [id]);
    return (res.rowCount || 0) > 0;
  }

  const store = await readLocalStore();
  const before = store[tableName].length;
  if (type === "registrations") {
    store.registrations = store.registrations.filter((r) => r.id !== id);
  } else if (type === "newsletter") {
    store.newsletter_subscriptions = store.newsletter_subscriptions.filter((r) => r.id !== id);
  } else {
    store.vibecode_ideas = store.vibecode_ideas.filter((r) => r.id !== id);
  }
  if (store[tableName].length === before) return false;
  await writeLocalStore(store);
  return true;
}

export async function getAllSubmissions(): Promise<{
  storage: "postgres" | "local";
  registrations: RegistrationRecord[];
  newsletter_subscriptions: NewsletterRecord[];
  vibecode_ideas: VibecodeIdeaRecord[];
}> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const [regs, news, ideas] = await Promise.all([
      pool.query<RegistrationRecord>(
        `SELECT id, full_name, phone, grade, goal, source_label, page_path, user_agent, ip_address, user_id, status, assigned_note, created_at
         FROM registrations ORDER BY created_at DESC LIMIT 1000`
      ),
      pool.query<NewsletterRecord>(
        `SELECT id, email, page_path, user_agent, ip_address, created_at
         FROM newsletter_subscriptions ORDER BY created_at DESC LIMIT 1000`
      ),
      pool.query<VibecodeIdeaRecord>(
        `SELECT id, idea, lang, page_path, user_agent, ip_address, user_id, created_at
         FROM vibecode_ideas ORDER BY created_at DESC LIMIT 1000`
      ),
    ]);
    return {
      storage: "postgres",
      registrations: regs.rows,
      newsletter_subscriptions: news.rows,
      vibecode_ideas: ideas.rows,
    };
  }

  const store = await readLocalStore();
  return {
    storage: "local",
    registrations: store.registrations,
    newsletter_subscriptions: store.newsletter_subscriptions,
    vibecode_ideas: store.vibecode_ideas,
  };
}

export async function getUserSubmissions(user: SafeUser): Promise<{
  storage: "postgres" | "local";
  registrations: RegistrationRecord[];
  vibecode_ideas: VibecodeIdeaRecord[];
}> {
  const cleanPhone = user.phone.trim();
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const [regs, ideas] = await Promise.all([
      cleanPhone
        ? pool.query<RegistrationRecord>(
            `SELECT id, full_name, phone, grade, goal, source_label, page_path, user_agent, ip_address, user_id, status, assigned_note, created_at
             FROM registrations
             WHERE user_id = $1 OR phone = $2
             ORDER BY created_at DESC LIMIT 100`,
            [user.id, cleanPhone]
          )
        : pool.query<RegistrationRecord>(
            `SELECT id, full_name, phone, grade, goal, source_label, page_path, user_agent, ip_address, user_id, status, assigned_note, created_at
             FROM registrations
             WHERE user_id = $1
             ORDER BY created_at DESC LIMIT 100`,
            [user.id]
          ),
      pool.query<VibecodeIdeaRecord>(
        `SELECT id, idea, lang, page_path, user_agent, ip_address, user_id, created_at
         FROM vibecode_ideas
         WHERE user_id = $1
         ORDER BY created_at DESC LIMIT 100`,
        [user.id]
      ),
    ]);
    return {
      storage: "postgres",
      registrations: regs.rows,
      vibecode_ideas: ideas.rows,
    };
  }

  const store = await readLocalStore();
  return {
    storage: "local",
    registrations: store.registrations.filter(
      (r) => r.user_id === user.id || (cleanPhone && r.phone === cleanPhone)
    ),
    vibecode_ideas: store.vibecode_ideas.filter((v) => v.user_id === user.id),
  };
}
