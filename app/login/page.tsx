// app/login/page.tsx - Pembungkus LoginForm
import LoginForm from "@/components/LoginForm";
import { Suspense } from "react";

export default function LoginPage() {
  return (
    <Suspense
      fallback={
        <div
          style={{
            minHeight: "50dvh",
            display: "grid",
            placeItems: "center",
            textAlign: "center",
            padding: 24,
            color: "white",
            fontWeight: 800,
            boxSizing: "border-box",
          }}
        >
          ⏳ Loading...
        </div>
      }
    >
      <LoginForm />
    </Suspense>
  );
}