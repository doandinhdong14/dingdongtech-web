import React from "react";
import { notFound, redirect } from "next/navigation";
import { getAllSubmissions } from "@/lib/db";
import { getCurrentUser, hasPermission } from "@/lib/auth";
import { AdminSubmissionsView } from "@/components/AdminSubmissionsView";
import { AccessDeniedView } from "@/components/AccessDeniedView";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ key: string }>;
}

export default async function DirectAdminPage({ params }: PageProps) {
  const { key } = await params;
  const providedKey = decodeURIComponent(key || "").trim();
  const expectedKey = (process.env.ADMIN_ACCESS_KEY || "").trim();
  const hasValidKey = Boolean(expectedKey && providedKey && providedKey === expectedKey);

  const user = await getCurrentUser();

  if (!user && !hasValidKey) {
    if (expectedKey && providedKey) {
      notFound();
    }
    redirect("/dang-nhap?next=/admin/submissions");
  }

  if (user && !hasPermission(user.role, "submissions:read") && !hasValidKey) {
    return (
      <AccessDeniedView
        user={user}
        requiredDescription="Quản trị viên (Admin) hoặc Cố vấn / Giảng viên (Staff)."
      />
    );
  }

  const data = await getAllSubmissions();

  return (
    <AdminSubmissionsView
      currentUser={user}
      accessKey={hasValidKey ? providedKey : undefined}
      storage={data.storage}
      registrations={data.registrations}
      newsletterSubscriptions={data.newsletter_subscriptions}
      vibecodeIdeas={data.vibecode_ideas}
    />
  );
}
