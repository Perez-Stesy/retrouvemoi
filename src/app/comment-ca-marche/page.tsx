import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Zap, Lock, Gift, type LucideIcon } from "lucide-react";

const STEPS = [
  {
    num: "01",
    title: "Creez votre compte",
    desc: "Inscrivez-vous gratuitement en quelques secondes avec votre email et numero de telephone.",
    tip: "Utilisez un email valide. Ajoutez votre numero pour etre contacte.",
  },
  {
    num: "02",
    title: "Declarez votre document",
    desc: "Que vous ayez perdu ou trouve un document, remplissez le formulaire avec les details.",
    tip: "Ajoutez le numero du document si possible. Plus de details = meilleur matching.",
  },
  {
    num: "03",
    title: "Matching automatique",
    desc: "Notre algorithme compare votre declaration avec notre base de donnees en temps reel.",
    tip: "Matching instantane par numero. Score de correspondance calcule.",
  },
  {
    num: "04",
    title: "Recevez une notification",
    desc: "Des qu&apos;une correspondance est trouvee, vous etes alerte par email.",
    tip: "Verifiez vos emails regulierement.",
  },
  {
    num: "05",
    title: "Echangez en toute securite",
    desc: "Utilisez notre messagerie integree pour convenir des modalites de restitution.",
    tip: "Ne partagez jamais vos coordonnees bancaires. Privilegiez les lieux publics.",
  },
  {
    num: "06",
    title: "Recuperez votre document",
    desc: "Rencontrez-vous et recuperez votre document. Confirmez la restitution sur la plateforme.",
    tip: "La restitution est TOUJOURS gratuite. Signalez tout comportement suspect.",
  },
];

export default function CommentCaMarche() {
  return (
    <div className="min-h-screen gradient-dark flex flex-col">
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-sm">RM</span>
          </div>
          <div>
            <div className="font-bold text-sm text-gray-900">RetrouveMoi</div>
            <div className="text-[10px] text-gray-400">BENIN</div>
          </div>
        </Link>
      </header>

      <main className="flex-1 px-4 py-6 ">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Comment ca marche ?</h1>
        <p className="text-sm text-gray-500 mb-6">
          Retrouvez vos documents perdus en 6 etapes simples.
        </p>

        <div className="flex flex-col gap-4 mb-8">
          {STEPS.map((s) => (
            <Card key={s.num}>
              <CardContent className="flex gap-4 items-start py-4">
                <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shrink-0">
                  <span className="text-white font-bold text-sm">{s.num}</span>
                </div>
                <div className="flex-1">
                  <h2 className="font-bold text-sm text-gray-900 mb-1">{s.title}</h2>
                  <p className="text-sm text-gray-500 mb-2">{s.desc}</p>
                  <div className="bg-gray-50 rounded-xl px-3 py-2 text-xs text-gray-400">
                    {s.tip}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <h2 className="text-lg font-bold text-gray-900 mb-4">Pourquoi utiliser RetrouveMoi Benin ?</h2>
        <div className="flex flex-col gap-3 mb-8">
          {( [
            ["Rapide", "Matching instantane grace a notre algorithme intelligent", Zap],
            ["Securise", "Vos donnees sont protegees et les echanges sont securises", Lock],
            ["Gratuit", "Service 100% gratuit pour tous les citoyens", Gift],
          ] as [string, string, LucideIcon][] ).map(([t, d, Icon]) => (
            <Card key={t}>
              <CardContent className="flex gap-4 items-center py-4">
                <div className="w-10 h-10 rounded-xl bg-green-50 border border-green-200 flex items-center justify-center shrink-0">
                  <Icon size={18} className="text-green-600" />
                </div>
                <div>
                  <div className="font-bold text-sm text-gray-900">{t}</div>
                  <div className="text-xs text-gray-400">{d}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex gap-3 mb-8">
          <Button variant="default" className="flex-1" asChild>
            <Link href="/inscription">Creer un compte gratuit</Link>
          </Button>
          <Button variant="outline" className="flex-1" asChild>
            <Link href="/declarer">Faire une declaration</Link>
          </Button>
        </div>
      </main>
    </div>
  );
}
