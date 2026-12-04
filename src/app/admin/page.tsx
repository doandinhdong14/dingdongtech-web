import { redirect } from "next/navigation";
import { getCurrentUser, hasPermission } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminRootPage() {
  const user = await getCurrentUser();
  if (!user) {
    redirect("/dang-nhap?next=/admin/submissions");
  }
  if (hasPermission(user.role, "submissions:read")) {
    redirect("/admin/submissions");
  }
  redirect("/portal");
}
