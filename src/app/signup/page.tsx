import { SignupForm } from "@/components/auth/SignupForm";
import { Logo } from "@/components/shared/Logo";
import Link from "next/link";

export default function SignupPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-muted/40">
      <div className="mb-8">
        <Link href="/">
          <Logo />
        </Link>
      </div>
      <SignupForm />
    </div>
  );
}
