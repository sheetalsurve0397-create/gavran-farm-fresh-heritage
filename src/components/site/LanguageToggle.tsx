import { useLang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

export function LanguageToggle({ className }: { className?: string }) {
  const { lang, setLang } = useLang();
  return (
    <div
      role="group"
      aria-label="Language"
      className={cn("inline-flex rounded-full border border-border bg-card p-0.5 text-sm", className)}
    >
      {(
        [
          ["mr", "मराठी"],
          ["hi", "हिंदी"],
          ["en", "English"],
        ] as const
      ).map(([code, label]) => (
        <Button
          key={code}
          variant="ghost"
          type="button"
          onClick={() => setLang(code)}
          aria-pressed={lang === code}
          className={cn(
            "h-auto rounded-full px-2 py-1 font-semibold transition-colors",
            lang === code ? "bg-gold text-gold-foreground" : "text-muted-foreground hover:text-foreground",
          )}
        >
          {label}
        </Button>
      ))}
    </div>
  );
}
