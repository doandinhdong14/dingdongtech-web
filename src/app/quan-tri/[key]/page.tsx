import React from "react";
import { notFound } from "next/navigation";
import { getAllSubmissions } from "@/lib/db";
import { AdminSubmissionsView } from "@/components/AdminSubmissionsView";

export const dynamic = "force-dynamic";

interface PageProps {
  params: Promise<{ key: string }>;
}

export default async function DirectAdminPage({ params }: PageProps) {
  const { key } = await params;
  const providedKey = decodeURIComponent(key || "").trim();
  const expectedKey = (process.env.ADMIN_ACCESS_KEY || "").trim();

  if (expectedKey && providedKey !== expectedKey) {
    notFound();
  }

  const data = await getAllSubmissions();

  return (
    <AdminSubmissionsView
      accessKey={providedKey}
      storage={data.storage}
      registrations={data.registrations}
      newsletterSubscriptions={data.newsletter_subscriptions}
      vibecodeIdeas={data.vibecode_ideas}
    />
  );
}
