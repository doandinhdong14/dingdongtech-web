import React from "react";
import { redirect } from "next/navigation";
import { isPostgresConfigured, listAllUsers, listAuditLogs } from "@/lib/db";
import { getCurrentUser, hasPermission } from "@/lib/auth";
import { AdminUsersView } from "@/components/AdminUsersView";
import { AccessDeniedView } from "@/components/AccessDeniedView";

export const dynamic = "force-dynamic";

export default async function AdminUsersPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/dang-nhap?next=/admin/users");
  }

  if (!hasPermission(user.role, "users:manage")) {
    return (
      <AccessDeniedView
        user={user}
        requiredDescription="Quản trị viên (Admin) để quản lý tài khoản và phân quyền hệ thống."
      />
    );
  }

  const [users, auditLogs] = await Promise.all([listAllUsers(), listAuditLogs(50)]);

  return (
    <AdminUsersView
      currentUser={user}
      storage={isPostgresConfigured() ? "postgres" : "local"}
      initialUsers={users}
      initialAuditLogs={auditLogs}
    />
  );
}
