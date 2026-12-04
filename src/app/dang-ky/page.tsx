import React from "react";
import { AuthFormView } from "@/components/AuthFormView";

export const dynamic = "force-dynamic";

interface PageProps {
  searchParams: Promise<{ next?: string }>;
}

export default async function RegisterPage({ searchParams }: PageProps) {
  const params = await searchParams;
  return <AuthFormView mode="register" nextPath={params.next} />;
}
