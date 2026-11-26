import { Link } from "@tanstack/react-router";
import logoAsset from "@/assets/gavranfarm-logo.jpg.asset.json";
import { useT } from "@/lib/i18n";
import { ui } from "@/lib/content";
import { cn } from "@/lib/utils";

export function Logo({ tone = "dark", className }: { tone?: "dark" | "light"; className?: string }) {
  const t = useT();
  return (
    <Link to="/" className={cn("flex shrink-0 items-center gap-2.5", className)} aria-label="GavRan Farm">
      <img
        src={logoAsset.url}
        alt="GavRan Farm logo"
        width={56}
        height={56}
        className="h-12 w-12 rounded-full bg-card shadow-soft md:h-14 md:w-14"
      />
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "whitespace-nowrap font-display text-xl md:text-2xl",
            tone === "dark" ? "text-soil" : "text-cream",
          )}
        >
          GavRan <span className="text-primary">Farm</span>
        </span>
        <span
          className={cn(
            "mt-1 text-[11px] font-semibold tracking-wide",
            tone === "dark" ? "text-muted-foreground" : "text-gold",
          )}
        >
          {t(ui.tagline)}
        </span>
      </span>
    </Link>
  );
}
