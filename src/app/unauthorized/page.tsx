import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils/cn";
import Link from "next/link";
import { IconLogin, IconHome } from "@tabler/icons-react";

export default function UnauthorizedPage() {
  return (
    <div className="auth-screen flex items-center justify-center px-4">
      <div className="text-center space-y-6">
        <h1 className="text-4xl font-bold text-foreground">Access Denied</h1>
        <p className="text-muted-foreground max-w-md mx-auto">
          You don&apos;t have permission to access this page. Please contact the
          administrator if you believe this is a mistake.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className={cn(buttonVariants({ variant: "outline" }), "gap-2")}
          >
            <IconHome className="w-4 h-4" />
            Return Home
          </Link>
          <Link
            href="/signin"
            className={cn(buttonVariants(), "gap-2")}
          >
            <IconLogin className="w-4 h-4" />
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}
