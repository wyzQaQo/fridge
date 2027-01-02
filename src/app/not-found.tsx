import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { SiteShell } from "@/components/layout/site-shell";

export default function GlobalNotFound() {
  return (
    <SiteShell locale="en">
      <div className="pt-36 pb-28 text-center px-4">
        <p className="text-xs font-mono uppercase tracking-widest text-primary">404</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight text-foreground">
          Page Not Found
        </h1>
        <p className="mt-3 text-muted-foreground max-w-md mx-auto">
          The requested page does not exist or is not available in this locale.
        </p>
        <div className="mt-8 flex justify-center gap-3">
          <Link href="/" className={cn(buttonVariants({ variant: "default" }), "rounded-md")}>
            Back to Home
          </Link>
          <Link
            href="/products/thermal-shock-chamber"
            className={cn(buttonVariants({ variant: "outline" }), "rounded-md")}
          >
            -86°C Thermal-Shock Chambers
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
