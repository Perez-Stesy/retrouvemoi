"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";

type Declaration = {
  id: string;
  type: string;
  documentType: string;
  fullName: string;
  documentNumber: string | null;
  city: string;
  phone: string;
  description: string | null;
  userId: string;
};

type Match = {
  id: string;
  fullName: string;
  city: string;
  phone: string;
  score: number;
};

type Message = {
  id: string;
  content: string;
  sender: { id: string; fullName: string };
};

export default function DocumentDetail() {
  const { id } = useParams();
  const [data, setData] = useState<{ declaration: Declaration; matches: Match[] } | null>(null);
  const [user, setUser] = useState<{ id: string } | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [content, setContent] = useState("");
  const [sending, setSending] = useState(false);
  const [notFoundError, setNotFoundError] = useState(false);

  useEffect(() => {
    fetch(`/api/declarations/${id}`)
      .then((r) => r.json())
      .then((d) => {
        if (d.declaration) setData(d);
        else setNotFoundError(true);
      })
      .catch(() => setNotFoundError(true));
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then(({ user }) => setUser(user))
      .catch(() => {});
  }, [id]);

  useEffect(() => {
    if (!user) return;
    fetch(`/api/messages?declarationId=${id}`)
      .then((r) => r.json())
      .then(({ messages }) => setMessages(messages || []));
  }, [id, user]);

  const sendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!content.trim()) return;
    setSending(true);
    const res = await fetch("/api/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ declarationId: id, content }),
    });
    const data = await res.json();
    setSending(false);
    if (res.ok) {
      setMessages((m) => [...m, data.message]);
      setContent("");
    }
  };

  if (notFoundError) {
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
        <main className="flex-1 flex items-center justify-center px-4 py-6">
          <div className="text-center">
            <p className="text-sm text-gray-500 mb-4">Declaration introuvable.</p>
            <Button variant="default" asChild>
              <Link href="/">Retour a l&apos;accueil</Link>
            </Button>
          </div>
        </main>
      </div>
    );
  }

  if (!data) {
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
          <Skeleton className="h-20 w-20 rounded-2xl mb-4" />
          <Skeleton className="h-8 w-48 mb-2" />
          <Skeleton className="h-4 w-32 mb-6" />
          <Skeleton className="h-40 rounded-2xl mb-4" />
          <Skeleton className="h-60 rounded-2xl" />
        </main>
      </div>
    );
  }

  const { declaration, matches } = data;
  const isLost = declaration.type === "perdu";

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
        <Button variant="ghost" size="sm" asChild>
          <Link href="/rechercher">Rechercher</Link>
        </Button>
      </header>

      <main className="flex-1 px-4 py-6 ">
        <div className="flex items-center gap-4 mb-6">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-xs font-bold shrink-0 ${
            isLost
              ? "bg-red-50 text-red-600 border border-red-200"
              : "bg-green-50 text-green-600 border border-green-200"
          }`}>
            {isLost ? "PERDU" : "TROUVE"}
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{declaration.documentType}</h1>
            <p className="text-sm text-gray-400">{declaration.city}</p>
          </div>
        </div>

        <Card className="mb-6">
          <CardContent className="py-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-[10px] uppercase text-gray-400 mb-1">Nom</div>
                <div className="text-sm font-medium text-gray-900">{declaration.fullName}</div>
              </div>
              {declaration.documentNumber && (
                <div>
                  <div className="text-[10px] uppercase text-gray-400 mb-1">Numero</div>
                  <div className="text-sm font-mono font-medium text-gray-900">{declaration.documentNumber}</div>
                </div>
              )}
              <div>
                <div className="text-[10px] uppercase text-gray-400 mb-1">Contact</div>
                <div className="text-sm font-medium text-gray-900">{declaration.phone}</div>
              </div>
              <div>
                <div className="text-[10px] uppercase text-gray-400 mb-1">Statut</div>
                <Badge variant={isLost ? "destructive" : "success"}>
                  {isLost ? "Perdu" : "Trouve"}
                </Badge>
              </div>
            </div>
            {declaration.description && (
              <div className="mt-4 pt-4 border-t border-gray-200">
                <div className="text-[10px] uppercase text-gray-400 mb-1">Details</div>
                <div className="text-sm text-gray-900">{declaration.description}</div>
              </div>
            )}
          </CardContent>
        </Card>

        {matches && matches.length > 0 && (
          <div className="mb-6">
            <h2 className="text-lg font-bold text-green-600 mb-3">
              Correspondances ({matches.length})
            </h2>
            <div className="flex flex-col gap-2">
              {matches.map((m) => (
                <Card key={m.id}>
                  <CardContent className="flex items-center gap-3 py-3">
                    <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                      <span className="text-green-600 font-bold text-sm">{m.score}</span>
                    </div>
                    <div className="flex-1">
                      <div className="font-semibold text-sm text-gray-900">{m.fullName}</div>
                      <div className="text-xs text-gray-400">{m.city}</div>
                    </div>
                    <Badge variant="success">Score {m.score}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}

        <Card>
          <CardHeader>
            <CardTitle>Messagerie</CardTitle>
          </CardHeader>
          <CardContent>
            {!user ? (
              <div className="text-center py-4">
                <p className="text-sm text-gray-500 mb-3">
                  Connectez-vous pour contacter cette personne.
                </p>
                <Button variant="default" asChild>
                  <Link href={`/connexion?next=/document/${id}`}>Se connecter</Link>
                </Button>
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-2 mb-4 max-h-64 overflow-y-auto">
                  {messages.length === 0 ? (
                    <div className="bg-gray-50 rounded-xl p-4 text-center text-sm text-gray-400">
                      Aucun message. Soyez le premier a ecrire !
                    </div>
                  ) : (
                    messages.map((m) => (
                      <div
                        key={m.id}
                        className={`rounded-xl px-3 py-2 text-sm max-w-[85%] ${
                          m.sender.id === user.id
                            ? "bg-green-600 text-white ml-auto"
                            : "bg-gray-100 text-gray-900"
                        }`}
                      >
                        {m.sender.id !== user.id && (
                          <div className="text-[10px] font-bold text-green-600 mb-0.5">
                            {m.sender.fullName}
                          </div>
                        )}
                        {m.content}
                      </div>
                    ))
                  )}
                </div>
                <form onSubmit={sendMessage} className="flex gap-2">
                  <Input
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Ecrire un message..."
                    className="flex-1"
                  />
                  <Button type="submit" variant="default" disabled={sending || !content.trim()}>
                    {sending ? "..." : "Envoyer"}
                  </Button>
                </form>
              </>
            )}
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
