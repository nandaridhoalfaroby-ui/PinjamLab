import LoginForm from "@/components/LoginForm";
import { Suspense } from "react";
export default function LoginPage() {
  return (
    <Suspense fallback={<div style={{ textAlign: "center", padding: 40, color: "white", fontWeight: 800 }}>⏳ Loading...</div>}>
      <LoginForm />
    </Suspense>
  );
}