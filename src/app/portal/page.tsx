import React from "react";
import { redirect } from "next/navigation";
import { getPermissionsForRole, getCurrentUser } from "@/lib/auth";
import { getUserSubmissions } from "@/lib/db";
import { PortalClientView } from "@/components/PortalClientView";

export const dynamic = "force-dynamic";

export default async function PortalPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/dang-nhap?next=/portal");
  }

  const [permissions, myData] = await Promise.all([
    Promise.resolve(getPermissionsForRole(user.role)),
    getUserSubmissions(user),
  ]);

  return (
    <PortalClientView
      initialUser={user}
      permissions={permissions}
      storage={myData.storage}
      registrations={myData.registrations}
      vibecodeIdeas={myData.vibecode_ideas}
    />
  );
}
