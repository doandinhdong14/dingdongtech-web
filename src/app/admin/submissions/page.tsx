import React from "react";
import { redirect } from "next/navigation";
import { getAllSubmissions } from "@/lib/db";
import { getCurrentUser, hasPermission } from "@/lib/auth";
import { AdminSubmissionsView } from "@/components/AdminSubmissionsView";
import { AccessDeniedView } from "@/components/AccessDeniedView";

export const dynamic = "force-dynamic";

export default async function AdminSubmissionsPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/dang-nhap?next=/admin/submissions");
  }

  if (!hasPermission(user.role, "submissions:read")) {
    return (
      <AccessDeniedView
        user={user}
        requiredDescription="Quản trị viên (Admin) hoặc Cố vấn / Giảng viên (Staff) để xem và xử lý dữ liệu form."
      />
    );
  }

  const data = await getAllSubmissions();

  return (
    <AdminSubmissionsView
      currentUser={user}
      storage={data.storage}
      registrations={data.registrations}
      newsletterSubscriptions={data.newsletter_subscriptions}
      vibecodeIdeas={data.vibecode_ideas}
    />
  );
}
