"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { BottomNav } from "@/components/bottom-nav";

type Stats = {
  total: number;
  lost: number;
  found: number;
  cities: number;
};

type Declaration = {
  id: string;
  type: string;
  documentType: string;
  city: string;
};

export default function Home() {
  const [stats, setStats] = useState<Stats>({ total: 0, lost: 0, found: 0, cities: 0 });
  const [latest, setLatest] = useState<Declaration[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/declarations")
      .then((r) => r.json())
      .then(({ declarations }) => {
        const list = declarations || [];
        setLatest(list.slice(0, 6));
        setStats({
          total: list.length,
          lost: list.filter((d: Declaration) => d.type === "perdu").length,
          found: list.filter((d: Declaration) => d.type === "trouve").length,
          cities: new Set(list.map((d: Declaration) => d.city)).size,
        });
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  return (
    <div className="min-h-screen bg-[#f8faf8]">
      {/* Header */}
      <header className="sticky top-0 z-20 bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-sm">RM</span>
          </div>
          <div>
            <div className="font-bold text-sm text-gray-900">RetrouveMoi</div>
            <div className="text-[10px] text-gray-400">BENIN</div>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/rechercher">Rechercher</Link>
          </Button>
          <Button variant="outline" size="sm" asChild>
            <Link href="/connexion">Connexion</Link>
          </Button>
        </div>
      </header>

      {/* Hero */}
      <section className="px-4 py-16 text-center">
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-green-200 bg-green-50 mb-6">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs text-green-700">+1600 citoyens nous font confiance</span>
          </div>
          <h1 className="text-3xl font-bold leading-tight mb-4 text-gray-900">
            Retrouvez vos documents<br />
            <span className="text-green-600">perdus au Benin</span>
          </h1>
          <p className="text-sm text-gray-500 max-w-sm mx-auto mb-8">
            La plateforme citoyenne qui relie ceux qui ont perdu une piece d&apos;identite a ceux qui l&apos;ont retrouvee.
          </p>
          <div className="flex gap-3 justify-center flex-wrap">
            <Button variant="destructive" size="lg" asChild>
              <Link href="/declarer?type=perdu">
                <span>J&apos;ai perdu un document</span>
              </Link>
            </Button>
            <Button size="lg" asChild>
              <Link href="/declarer?type=trouve">
                <span>J&apos;ai trouve un document</span>
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Main content */}
      <main className="px-4 py-8">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3 mb-8">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-24 rounded-xl" />
            ))
          ) : (
            [
              [stats.total, "Declarations", "text-green-600"],
              [stats.lost, "Perdus", "text-red-600"],
              [stats.found, "Trouves", "text-green-600"],
              [stats.cities, "Villes", "text-amber-600"],
            ].map(([value, label, color]) => (
              <Card key={label}>
                <CardContent className="p-4 text-center">
                  <div className={`text-3xl font-bold ${color as string}`}>{value as number}</div>
                  <div className="text-xs text-gray-500 mt-1">{label as string}</div>
                </CardContent>
              </Card>
            ))
          )}
        </div>

        {/* Latest declarations */}
        <h2 className="text-xl font-bold mb-4 text-gray-900">Dernieres declarations</h2>
        <div className="flex flex-col gap-3 mb-8">
          {loading ? (
            Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-xl" />
            ))
          ) : latest.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center mx-auto mb-3">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-gray-400"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>
                </div>
                <p className="text-sm text-gray-500">
                  Aucune declaration pour l&apos;instant. Soyez le premier !
                </p>
              </CardContent>
            </Card>
          ) : (
            latest.map((d) => (
              <Link key={d.id} href={`/document/${d.id}`}>
                <Card className="cursor-pointer hover:bg-gray-50">
                  <CardContent className="flex gap-4 items-center py-4">
                    <div className={`w-14 h-14 rounded-xl flex items-center justify-center text-xs font-bold shrink-0 ${
                      d.type === "perdu" 
                        ? "bg-red-50 text-red-600 border border-red-200" 
                        : "bg-green-50 text-green-600 border border-green-200"
                    }`}>
                      {d.type === "perdu" ? "PERDU" : "TROUVE"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm text-gray-900">{d.documentType}</div>
                      <div className="text-xs text-gray-500">{d.city}</div>
                    </div>
                    <Badge variant={d.type === "perdu" ? "destructive" : "success"}>
                      {d.type === "perdu" ? "Perdu" : "Trouve"}
                    </Badge>
                  </CardContent>
                </Card>
              </Link>
            ))
          )}
        </div>

        {/* How it works */}
        <h2 className="text-xl font-bold mb-4 text-gray-900">Comment ca marche ?</h2>
        <div className="flex flex-col gap-4 mb-8">
          {[
            ["01", "Declarez", "Signalez votre document perdu ou trouve en quelques clics."],
            ["02", "Correspondance", "Nous comparons automatiquement les declarations perdues et trouvees."],
            ["03", "Contactez", "Echangez via la messagerie integree et organisez la restitution."],
          ].map(([n, t, d], i) => (
            <Card key={n} className={i === 1 ? "ml-6" : ""}>
              <CardContent className={`flex gap-4 items-start py-4 ${i === 2 ? "flex-row-reverse text-right" : ""}`}>
                <div className="w-10 h-10 gradient-primary rounded-xl flex items-center justify-center shrink-0">
                  <span className="text-white font-bold text-sm">{n}</span>
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-sm text-gray-900">{t}</div>
                  <div className="text-xs text-gray-500 mt-1">{d}</div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="flex gap-3 mb-8">
          <Button variant="outline" className="flex-1" asChild>
            <Link href="/comment-ca-marche">En savoir plus</Link>
          </Button>
          <Button className="flex-1" asChild>
            <Link href="/statistiques">Statistiques</Link>
          </Button>
        </div>
      </main>

      {/* Footer */}
      <footer className="px-4 py-6 border-t border-gray-200">
        <div className="flex flex-wrap gap-3 justify-center text-xs text-gray-500 mb-4">
          <Link href="/comment-ca-marche" className="hover:text-gray-900 transition-colors">Comment ca marche</Link>
          <Link href="/statistiques" className="hover:text-gray-900 transition-colors">Statistiques</Link>
          <Link href="/carte" className="hover:text-gray-900 transition-colors">Carte</Link>
          <Link href="/mentions-legales" className="hover:text-gray-900 transition-colors">Mentions legales</Link>
          <Link href="/cgu" className="hover:text-gray-900 transition-colors">CGU</Link>
          <Link href="/confidentialite" className="hover:text-gray-900 transition-colors">Confidentialite</Link>
        </div>
        <p className="text-center text-[10px] text-gray-400">
          &copy; 2026 RetrouveMoi Benin. Tous droits reserves.
        </p>
      </footer>

      {/* Bottom nav */}
      <BottomNav />
    </div>
  );
}
