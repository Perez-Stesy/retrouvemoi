"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { BottomNav } from "@/components/bottom-nav";
import { Lock, FileText } from "lucide-react";

type Declaration = {
  id: string;
  type: string;
  documentType: string;
  city: string;
  status: string;
};

export default function Messages() {
  const [user, setUser] = useState<{ id: string } | null>(null);
  const [mine, setMine] = useState<Declaration[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then(({ user }) => {
        setUser(user);
        if (user) {
          fetch("/api/declarations")
            .then((r) => r.json())
            .then(({ declarations }) => {
              setMine((declarations || []).filter((d: Declaration & { userId: string }) => d.userId === user.id));
              setLoading(false);
            })
            .catch(() => setLoading(false));
        } else {
          setLoading(false);
        }
      })
      .catch(() => setLoading(false));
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
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Mes declarations</h1>

        {!user && !loading && (
          <Card>
            <CardContent className="py-8 text-center">
              <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center mx-auto mb-3">
                <Lock size={18} className="text-gray-400" />
              </div>
              <p className="text-sm text-gray-500 mb-4">
                Connectez-vous pour voir vos declarations.
              </p>
              <Link href="/connexion?next=/messages" className="text-green-600 font-semibold text-sm hover:underline">
                Se connecter
              </Link>
            </CardContent>
          </Card>
        )}

        {loading && (
          <div className="flex flex-col gap-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-20 rounded-2xl" />
            ))}
          </div>
        )}

        {!loading && user && mine.length === 0 && (
          <Card>
            <CardContent className="py-8 text-center">
              <div className="w-10 h-10 rounded-full bg-gray-100 border border-gray-200 flex items-center justify-center mx-auto mb-3">
                <FileText size={18} className="text-gray-400" />
              </div>
              <p className="text-sm text-gray-500">
                Vous n&apos;avez encore aucune declaration.
              </p>
            </CardContent>
          </Card>
        )}

        <div className="flex flex-col gap-3">
          {mine.map((d) => (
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
                  <div className="flex-1">
                    <div className="font-semibold text-sm text-gray-900">{d.documentType} — {d.city}</div>
                    <div className="text-xs text-gray-400">
                      {d.type === "perdu" ? "Perdu" : "Trouve"}
                    </div>
                  </div>
                  <Badge variant={d.status === "resolu" ? "success" : "outline"}>
                    {d.status === "resolu" ? "Resolu" : "Actif"}
                  </Badge>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
