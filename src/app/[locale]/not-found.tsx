import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 text-center">
      <p className="text-xs tracking-[0.35em] text-gold uppercase">404</p>
      <h1 className="mt-4 font-display text-4xl text-foreground">
        Page not found
      </h1>
      <p className="mt-3 max-w-md text-muted">
        The page you are looking for may have moved. Return home to continue.
      </p>
      <Button asChild variant="gold" className="mt-8">
        <Link href="/">Back home</Link>
      </Button>
    </div>
  );
}
