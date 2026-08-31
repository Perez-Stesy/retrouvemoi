"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { BottomNav } from "@/components/bottom-nav";
import { Search } from "lucide-react";

const DOC_TYPES = ["CIP", "Passeport", "Permis", "Carte grise", "Autre"];
const CITIES = [
  "Cotonou", "Porto-Novo", "Parakou", "Abomey", "Bohicon",
  "Ouidah", "Natitingou", "Djougou", "Lokossa", "Kandi",
];

type Declaration = {
  id: string;
  type: string;
  documentType: string;
  city: string;
};

export default function Rechercher() {
  const [q, setQ] = useState("");
  const [documentType, setDocumentType] = useState("Tous");
  const [city, setCity] = useState("Toutes");
  const [type, setType] = useState("");
  const [results, setResults] = useState<Declaration[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams();
    if (q) params.set("q", q);
    if (documentType !== "Tous") params.set("documentType", documentType);
    if (city !== "Toutes") params.set("city", city);
    if (type) params.set("type", type);

    setLoading(true);
    const t = setTimeout(() => {
      fetch(`/api/declarations?${params.toString()}`)
        .then((r) => r.json())
        .then(({ declarations }) => {
          setResults(declarations || []);
          setLoading(false);
        })
        .catch(() => setLoading(false));
    }, 300);
    return () => clearTimeout(t);
  }, [q, documentType, city, type]);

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
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Rechercher un document</h1>

        <div className="flex gap-2 mb-4">
          {[
            ["", "Tous"],
            ["perdu", "Perdus"],
            ["trouve", "Trouves"],
          ].map(([key, label]) => (
            <Button
              key={key}
              variant={type === key ? "default" : "outline"}
              size="sm"
              className="flex-1"
              onClick={() => setType(key)}
            >
              {label}
            </Button>
          ))}
        </div>

        <Input
          placeholder="Nom, numero, ville..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
          className="mb-3"
        />

        <div className="flex gap-2 mb-6">
          <Select value={documentType} onChange={(e) => setDocumentType(e.target.value)} className="flex-1">
            <option>Tous</option>
            {DOC_TYPES.map((d) => <option key={d}>{d}</option>)}
          </Select>
          <Select value={city} onChange={(e) => setCity(e.target.value)} className="flex-1">
            <option>Toutes</option>
            {CITIES.map((c) => <option key={c}>{c}</option>)}
          </Select>
        </div>

        <div className="flex flex-col gap-3">
          {loading ? (
            Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-2xl" />
            ))
          ) : results.length === 0 ? (
            <Card>
              <CardContent className="py-8 text-center">
                <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center mx-auto mb-3">
                  <Search size={18} className="text-gray-400" />
                </div>
                <p className="text-sm text-gray-500">Aucun resultat pour ces criteres.</p>
              </CardContent>
            </Card>
          ) : (
            results.map((d) => (
              <Link key={d.id} href={`/document/${d.id}`}>
                <Card className="cursor-pointer">
                  <CardContent className="flex gap-4 items-center py-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-[10px] font-bold shrink-0 ${
                      d.type === "perdu"
                        ? "bg-red-50 text-red-600 border border-red-200"
                        : "bg-green-50 text-green-600 border border-green-200"
                    }`}>
                      {d.type === "perdu" ? "PERDU" : "TROUVE"}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-semibold text-sm text-gray-900">{d.documentType}</div>
                      <div className="text-xs text-gray-400">{d.city}</div>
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

        {!loading && results.length > 0 && (
          <p className="text-xs text-center text-gray-400 mt-4">
            {results.length} resultat{results.length > 1 ? "s" : ""}
          </p>
        )}
      </main>

      <BottomNav />
    </div>
  );
}
