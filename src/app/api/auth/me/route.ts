import { NextResponse } from "next/server";
import { countAdmins, isPostgresConfigured } from "@/lib/db";
import { getCurrentUser, getPermissionsForRole } from "@/lib/auth";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [user, adminCount] = await Promise.all([getCurrentUser(), countAdmins()]);

    return NextResponse.json(
      {
        ok: true,
        user,
        permissions: user ? getPermissionsForRole(user.role) : [],
        needsAdminSetup: adminCount === 0,
        requiresSetupKey: Boolean((process.env.ADMIN_ACCESS_KEY || "").trim()),
        storage: isPostgresConfigured() ? "postgres" : "local",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Auth me error:", error);
    return NextResponse.json(
      { ok: false, user: null, permissions: [], needsAdminSetup: false },
      { status: 200 }
    );
  }
}
