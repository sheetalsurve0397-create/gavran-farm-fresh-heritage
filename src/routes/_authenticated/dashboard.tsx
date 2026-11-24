import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, Eye, LogOut, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Stars } from "@/components/site/StarRating";
import { useVisitorCount } from "@/hooks/use-visitor-count";
import { supabase } from "@/integrations/supabase/client";
import { useT } from "@/lib/i18n";
import { countPending } from "@/lib/reviews";

export const Route = createFileRoute("/_authenticated/dashboard")({
  head: () => ({
    meta: [
      { title: "डॅशबोर्ड | GavRan Farm Dashboard" },
      { name: "description", content: "GavRan Farm अभिप्राय व्यवस्थापन आणि भेटींची संख्या." },
      { property: "og:title", content: "GavRan Farm Dashboard" },
      { property: "og:description", content: "Manage reviews and see visitor counts." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: Dashboard,
});

function Dashboard() {
  const t = useT();
  const qc = useQueryClient();
  const navigate = useNavigate();
  const visitors = useVisitorCount(false);

  const admin = useQuery({
    queryKey: ["is-admin"],
    queryFn: async () => {
      const { data: u } = await supabase.auth.getUser();
      if (!u.user) return false;
      const { data } = await supabase.rpc("has_role", { _user_id: u.user.id, _role: "admin" });
      return data === true;
    },
  });

  const reviews = useQuery({
    queryKey: ["admin-reviews"],
    enabled: admin.data === true,
    queryFn: async () => {
      const { data, error } = await supabase.from("reviews").select("*").order("created_at", { ascending: false });
      if (error) throw error;
      return data;
    },
  });

  const refresh = () => {
    void qc.invalidateQueries({ queryKey: ["admin-reviews"] });
    void qc.invalidateQueries({ queryKey: ["reviews", "approved"] });
  };
  const approve = async (id: string) => {
    await supabase.from("reviews").update({ status: "approved", approved_at: new Date().toISOString() }).eq("id", id);
    refresh();
  };
  const remove = async (id: string) => {
    if (!window.confirm(t({ mr: "हा अभिप्राय हटवायचा?", en: "Delete this review?" }))) return;
    await supabase.from("reviews").delete().eq("id", id);
    refresh();
  };
  const signOut = async () => {
    await qc.cancelQueries();
    qc.clear();
    await supabase.auth.signOut();
    navigate({ to: "/auth", replace: true });
  };

  const list = reviews.data ?? [];
  const pending = countPending(list);

  return (
    <section className="bg-grain py-12">
      <div className="mx-auto max-w-6xl space-y-6 px-4 lg:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="text-3xl text-primary md:text-4xl">{t({ mr: "फार्म डॅशबोर्ड", en: "Farm Dashboard" })}</h1>
          <Button variant="outline" onClick={signOut}>
            <LogOut /> {t({ mr: "बाहेर पडा", en: "Sign out" })}
          </Button>
        </div>

        <div className="rounded-3xl bg-card p-6 shadow-soft">
          <Eye className="size-7 text-primary" />
          <p className="mt-2 text-muted-foreground">{t({ mr: "एकूण भेटी", en: "Total Visitors" })}</p>
          <p className="font-display text-4xl text-primary">{visitors ?? "—"}</p>
        </div>

        {admin.data === false && (
          <p className="rounded-3xl bg-card p-6 shadow-soft">
            {t({ mr: "हे खाते अ‍ॅडमिन नाही.", en: "This account is not an admin." })}
          </p>
        )}

        {admin.data === true && (
          <div className="rounded-3xl bg-card p-6 shadow-soft">
            <h2 className="flex items-center gap-3 text-2xl text-primary">
              {t({ mr: "अभिप्राय व्यवस्थापन", en: "Manage Reviews" })}
              {pending > 0 && (
                <span className="rounded-full bg-destructive px-2.5 py-0.5 text-sm font-bold text-destructive-foreground">
                  {pending}
                </span>
              )}
            </h2>
            {list.length === 0 && (
              <p className="mt-4 text-muted-foreground">{t({ mr: "अजून अभिप्राय नाहीत.", en: "No reviews yet." })}</p>
            )}
            <ul className="mt-4 space-y-3">
              {list.map((r) => (
                <li key={r.id} className="flex flex-wrap items-start justify-between gap-3 rounded-2xl border border-border p-4">
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold">{r.name}</span>
                      <span className="text-sm text-muted-foreground">{r.place}</span>
                      <Stars value={r.rating} />
                      <span className="rounded-full bg-secondary px-2 py-0.5 text-xs font-bold text-secondary-foreground">
                        {r.status === "pending" ? t({ mr: "प्रलंबित", en: "Pending" }) : t({ mr: "मंजूर", en: "Approved" })}
                      </span>
                    </div>
                    <p className="mt-1 text-foreground/85">{r.comment}</p>
                  </div>
                  <div className="flex gap-2">
                    {r.status === "pending" && (
                      <Button variant="farm" size="sm" onClick={() => approve(r.id)}>
                        <Check /> {t({ mr: "मंजूर करा", en: "Approve" })}
                      </Button>
                    )}
                    <Button variant="destructive" size="sm" onClick={() => remove(r.id)}>
                      <Trash2 /> {t({ mr: "हटवा", en: "Delete" })}
                    </Button>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
