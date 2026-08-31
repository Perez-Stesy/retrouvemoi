"use client";

import { useState, Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { registerSchema, type RegisterInput } from "@/lib/validations";
import { UserPlus } from "lucide-react";

function InscriptionForm() {
  const router = useRouter();
  const params = useSearchParams();
  const next = params.get("next") || "/";

  const [form, setForm] = useState<RegisterInput>({
    fullName: "",
    phone: "",
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof RegisterInput, string>>>({});
  const [serverError, setServerError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const update = (k: keyof RegisterInput) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setServerError("");

    const result = registerSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof RegisterInput, string>> = {};
      result.error.issues.forEach((issue) => {
        const field = issue.path[0] as keyof RegisterInput;
        fieldErrors[field] = issue.message;
      });
      setErrors(fieldErrors);
      return;
    }
    setErrors({});

    setSubmitting(true);
    const res = await fetch("/api/auth/register", {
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
    router.push(next);
  };

  return (
    <div className="min-h-screen bg-[#f8faf8] flex flex-col">
      <header className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 bg-green-600 rounded-xl flex items-center justify-center">
            <span className="text-white font-bold text-sm">RM</span>
          </div>
          <div>
            <div className="font-bold text-sm text-gray-900">RetrouveMoi</div>
            <div className="text-[10px] text-gray-400">BENIN</div>
          </div>
        </Link>
      </header>

      <main className="flex-1 flex items-center justify-center px-4 py-8">
        <Card className="w-full max-w-md bg-white border-gray-200 rounded-xl">
          <CardHeader className="text-center pb-2">
            <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <UserPlus size={28} className="text-white" />
            </div>
            <CardTitle className="text-2xl text-gray-900">Creer un compte</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="fullName" className="text-gray-900">Nom complet</Label>
                <Input
                  id="fullName"
                  value={form.fullName}
                  onChange={update("fullName")}
                  placeholder="Ex. Jean Dupont"
                  className={errors.fullName ? "border-red-600" : ""}
                />
                {errors.fullName && (
                  <p className="text-xs text-red-600">{errors.fullName}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="phone" className="text-gray-900">Telephone</Label>
                <Input
                  id="phone"
                  value={form.phone}
                  onChange={update("phone")}
                  placeholder="Ex. 01 97 00 00 00"
                  className={errors.phone ? "border-red-600" : ""}
                />
                {errors.phone && (
                  <p className="text-xs text-red-600">{errors.phone}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="email" className="text-gray-900">Email (optionnel)</Label>
                <Input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={update("email")}
                  placeholder="Ex. jean@email.com"
                  className={errors.email ? "border-red-600" : ""}
                />
                {errors.email && (
                  <p className="text-xs text-red-600">{errors.email}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="password" className="text-gray-900">Mot de passe (6 car. min.)</Label>
                <Input
                  id="password"
                  type="password"
                  value={form.password}
                  onChange={update("password")}
                  className={errors.password ? "border-red-600" : ""}
                />
                {errors.password && (
                  <p className="text-xs text-red-600">{errors.password}</p>
                )}
              </div>

              {serverError && (
                <div className="bg-red-600/10 border border-red-600/30 rounded-xl p-3 text-xs text-red-600">
                  {serverError}
                </div>
              )}

              <Button
                type="submit"
                variant="default"
                className="w-full bg-green-600 hover:bg-green-700 text-white"
                disabled={submitting}
              >
                {submitting ? "Creation..." : "Creer mon compte"}
              </Button>
            </form>

            <p className="text-xs text-center mt-6 text-gray-400">
              Deja inscrit ?{" "}
              <Link
                href={`/connexion?next=${encodeURIComponent(next)}`}
                className="text-green-600 font-semibold hover:text-green-700 hover:underline"
              >
                Connectez-vous
              </Link>
            </p>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}

export default function Inscription() {
  return (
    <Suspense fallback={null}>
      <InscriptionForm />
    </Suspense>
  );
}
