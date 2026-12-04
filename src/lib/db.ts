import { Pool } from "pg";
import fs from "fs/promises";
import path from "path";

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
  created_at: string;
}

const globalForDb = globalThis as unknown as {
  pgPool?: Pool;
  dbInitialized?: Promise<void>;
};

function getPool(): Pool | null {
  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) return null;

  if (!globalForDb.pgPool) {
    const needsSsl =
      connectionString.includes("sslmode=require") ||
      (!connectionString.includes(".railway.internal") &&
        !connectionString.includes("localhost") &&
        !connectionString.includes("127.0.0.1"));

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

async function ensureSchema(pool: Pool): Promise<void> {
  if (!globalForDb.dbInitialized) {
    globalForDb.dbInitialized = (async () => {
      await pool.query(`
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
          created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);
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
  registrations: RegistrationRecord[];
  newsletter_subscriptions: NewsletterRecord[];
  vibecode_ideas: VibecodeIdeaRecord[];
}

async function readLocalStore(): Promise<LocalStore> {
  try {
    const raw = await fs.readFile(LOCAL_FILE, "utf8");
    return JSON.parse(raw) as LocalStore;
  } catch {
    return {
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

export async function saveRegistration(input: {
  fullName: string;
  phone: string;
  grade: string;
  goal: string;
  sourceLabel: string;
  pagePath: string;
  userAgent: string;
  ipAddress: string;
}): Promise<RegistrationRecord> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const res = await pool.query<RegistrationRecord>(
      `INSERT INTO registrations (full_name, phone, grade, goal, source_label, page_path, user_agent, ip_address)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id, full_name, phone, grade, goal, source_label, page_path, user_agent, ip_address, created_at`,
      [
        input.fullName,
        input.phone,
        input.grade,
        input.goal,
        input.sourceLabel,
        input.pagePath,
        input.userAgent,
        input.ipAddress,
      ]
    );
    return res.rows[0];
  }

  const store = await readLocalStore();
  const record: RegistrationRecord = {
    id: store.registrations.length + 1,
    full_name: input.fullName,
    phone: input.phone,
    grade: input.grade,
    goal: input.goal,
    source_label: input.sourceLabel,
    page_path: input.pagePath,
    user_agent: input.userAgent,
    ip_address: input.ipAddress,
    created_at: new Date().toISOString(),
  };
  store.registrations.unshift(record);
  await writeLocalStore(store);
  return record;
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
    id: store.newsletter_subscriptions.length + 1,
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
}): Promise<VibecodeIdeaRecord> {
  const pool = getPool();
  if (pool) {
    await ensureSchema(pool);
    const res = await pool.query<VibecodeIdeaRecord>(
      `INSERT INTO vibecode_ideas (idea, lang, page_path, user_agent, ip_address)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id, idea, lang, page_path, user_agent, ip_address, created_at`,
      [input.idea, input.lang, input.pagePath, input.userAgent, input.ipAddress]
    );
    return res.rows[0];
  }

  const store = await readLocalStore();
  const record: VibecodeIdeaRecord = {
    id: store.vibecode_ideas.length + 1,
    idea: input.idea,
    lang: input.lang,
    page_path: input.pagePath,
    user_agent: input.userAgent,
    ip_address: input.ipAddress,
    created_at: new Date().toISOString(),
  };
  store.vibecode_ideas.unshift(record);
  await writeLocalStore(store);
  return record;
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
        `SELECT id, full_name, phone, grade, goal, source_label, page_path, user_agent, ip_address, created_at
         FROM registrations ORDER BY created_at DESC LIMIT 1000`
      ),
      pool.query<NewsletterRecord>(
        `SELECT id, email, page_path, user_agent, ip_address, created_at
         FROM newsletter_subscriptions ORDER BY created_at DESC LIMIT 1000`
      ),
      pool.query<VibecodeIdeaRecord>(
        `SELECT id, idea, lang, page_path, user_agent, ip_address, created_at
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
    ...store,
  };
}
