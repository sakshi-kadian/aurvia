"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { AuthPage } from "@/components/auth/authpage";
import { AuthModal } from "@/components/auth/authmodal";

export default function Auth() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [role, setRole] = useState<"student" | "club_admin" | null>(null);

  const handleRoleSelect = (r: "student" | "club_admin") => {
    setRole(r);
    setModalOpen(true);
  };

  return (
    <>
      <AuthPage
        onRoleSelect={handleRoleSelect}
        onBack={() => router.back()}/>
      <AuthModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        role={role}/>
    </>
  );
}

