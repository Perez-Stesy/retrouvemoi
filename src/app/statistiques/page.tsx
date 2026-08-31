"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

type Stats = {
  total: number;
  lost: number;
  found: number;
  cities: number;
  users: number;
  resolved: number;
  byDocumentType: { type: string; count: number }[];
  byCity: { city: string; count: number }[];
};

export default function Statistiques() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch("/api/stats")
      .then((r) => r.json())
      .then(setStats)
      .catch(() => {});
  }, []);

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
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Statistiques</h1>
        <p className="text-xs text-gray-400 mb-6">Donnees en temps reel depuis la base de donnees.</p>

        {!stats && (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-2xl" />
            ))}
          </div>
        )}

        {stats && (
          <>
            <div className="grid grid-cols-2 gap-3 mb-6">
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-green-600">{stats.total}</div>
                  <div className="text-xs text-gray-400 mt-1">Documents actifs</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-green-600">{stats.resolved}</div>
                  <div className="text-xs text-gray-400 mt-1">Resolus</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-red-600">{stats.lost}</div>
                  <div className="text-xs text-gray-400 mt-1">Perdus</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-green-600">{stats.found}</div>
                  <div className="text-xs text-gray-400 mt-1">Trouves</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-green-600">{stats.users}</div>
                  <div className="text-xs text-gray-400 mt-1">Citoyens inscrits</div>
                </CardContent>
              </Card>
              <Card>
                <CardContent className="p-4 text-center">
                  <div className="text-3xl font-bold text-gray-900">{stats.cities}</div>
                  <div className="text-xs text-gray-400 mt-1">Villes couvertes</div>
                </CardContent>
              </Card>
            </div>

            {stats.byDocumentType.length > 0 && (
              <Card className="mb-6">
                <CardHeader>
                  <CardTitle className="text-lg">Par type de document</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-3">
                    {stats.byDocumentType.map((d) => (
                      <div key={d.type}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-900">{d.type}</span>
                          <span className="font-bold text-gray-900">{d.count}</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full gradient-primary rounded-full transition-all duration-500"
                            style={{ width: `${(d.count / stats.total) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}

            {stats.byCity.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Par ville (Top 10)</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-col gap-3">
                    {stats.byCity.map((c) => (
                      <div key={c.city}>
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-gray-900">{c.city}</span>
                          <span className="font-bold text-gray-900">{c.count}</span>
                        </div>
                        <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-green-600 rounded-full transition-all duration-500"
                            style={{ width: `${(c.count / stats.total) * 100}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            )}
          </>
        )}
      </main>
    </div>
  );
}
