"use client";

import { useEffect, useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select } from "@/components/ui/select";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { declarationSchema, type DeclarationInput } from "@/lib/validations";

const DOC_TYPES = ["CIP", "Passeport", "Permis", "Carte grise", "Autre"];
const CITIES = [
  "Cotonou", "Porto-Novo", "Parakou", "Abomey", "Bohicon",
  "Ouidah", "Natitingou", "Djougou", "Lokossa", "Kandi",
];

function DeclarerForm() {
  const router = useRouter();
  const params = useSearchParams();
  const initialType = params.get("type") === "trouve" ? "trouve" : "perdu";

  const [user, setUser] = useState<unknown>(undefined);
  const [type, setType] = useState<"perdu" | "trouve">(initialType as "perdu" | "trouve");
  const [form, setForm] = useState<DeclarationInput>({
    type: initialType,
    documentType: "CIP",
    fullName: "",
    documentNumber: "",
    city: CITIES[0],
    phone: "",
    description: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof DeclarationInput, string>>>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch("/api/auth/me")
      .then((r) => r.json())
      .then(({ user }) => setUser(user))
      .catch(() => setUser(null));
  }, []);

  const update = (k: keyof DeclarationInput) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    const dataToValidate = { ...form, type };
    const result = declarationSchema.safeParse(dataToValidate);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof DeclarationInput, string>> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof DeclarationInput;
        fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});

    setSubmitting(true);
    const res = await fetch("/api/declarations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(result.data),
    });
    const data = await res.json();
    setSubmitting(false);

    if (!res.ok) {
      setServerError(data.error || "Une erreur est survenue.");
      return;
    }
    router.push(`/document/${data.id}`);
  };

  if (user === undefined) return null;

  if (user === null) {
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
        <main className="flex-1 flex items-center justify-center px-4 py-8">
          <Card className="w-full max-w-md text-center">
            <CardContent className="pt-6">
              <p className="text-sm text-gray-500 mb-4">
                Connectez-vous pour publier une declaration.
              </p>
              <Button variant="default" asChild>
                <Link href={`/connexion?next=/declarer?type=${type}`}>Se connecter</Link>
              </Button>
              <p className="text-xs mt-3 text-gray-400">
                Pas encore de compte ?{" "}
                <Link href={`/inscription?next=/declarer?type=${type}`} className="text-green-600 font-semibold">Inscrivez-vous</Link>
              </p>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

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
        <div className="flex gap-3 mb-6">
          <Button
            type="button"
            variant={type === "perdu" ? "destructive" : "outline"}
            className="flex-1"
            onClick={() => setType("perdu")}
          >
            Perdu
          </Button>
          <Button
            type="button"
            variant={type === "trouve" ? "success" : "outline"}
            className="flex-1"
            onClick={() => setType("trouve")}
          >
            Trouve
          </Button>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>
              {type === "perdu" ? "Declarer un document perdu" : "Signaler un document trouve"}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label>Type de document</Label>
                <Select value={form.documentType} onChange={update("documentType")}>
                  {DOC_TYPES.map((d) => <option key={d}>{d}</option>)}
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <Label>Nom sur le document</Label>
                <Input
                  value={form.fullName}
                  onChange={update("fullName")}
                  placeholder="Ex. Aissatou KOUDOU"
                  className={errors.fullName ? "border-red-600" : ""}
                />
                {errors.fullName && <p className="text-xs text-red-600">{errors.fullName}</p>}
              </div>

              <div className="flex flex-col gap-2">
                <Label>Numero du document (optionnel)</Label>
                <Input
                  value={form.documentNumber}
                  onChange={update("documentNumber")}
                  placeholder="Ex. BJ1234567"
                />
              </div>

              <div className="flex flex-col gap-2">
                <Label>Ville</Label>
                <Select value={form.city} onChange={update("city")}>
                  {CITIES.map((c) => <option key={c}>{c}</option>)}
                </Select>
              </div>

              <div className="flex flex-col gap-2">
                <Label>Votre telephone (contact)</Label>
                <Input
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="Ex. 01 97 00 00 00"
                  className={errors.phone ? "border-red-600" : ""}
                />
                {errors.phone && <p className="text-xs text-red-600">{errors.phone}</p>}
              </div>

              <div className="flex flex-col gap-2">
                <Label>Details utiles (optionnel)</Label>
                <Textarea
                  value={form.description}
                  onChange={update("description")}
                  placeholder="Decrivez les circonstances..."
                />
              </div>

              {serverError && (
                <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-xs text-red-600">
                  {serverError}
                </div>
              )}

              <Button
                type="submit"
                variant={type === "perdu" ? "destructive" : "success"}
                className="w-full"
                disabled={submitting}
              >
                {submitting ? "Enregistrement..." : type === "perdu" ? "Declarer la perte" : "Signaler la trouvaille"}
              </Button>
            </form>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

export default function Declarer() {
  return (
    <Suspense fallback={null}>
      <DeclarerForm />
    </Suspense>
  );
}
