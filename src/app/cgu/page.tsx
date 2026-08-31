import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function CGU() {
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
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Conditions Generales d&apos;Utilisation</h1>

        <div className="flex flex-col gap-4">
          {[
            ["Article 1 - Objet", "Les presentes CGU regissent l&apos;utilisation de la plateforme RetrouveMoi Benin. En utilisant ce service, vous acceptez ces conditions."],
            ["Article 2 - Inscription", "L&apos;inscription est gratuite. Vous vous engagez a fournir des informations exactes. Un compte par personne."],
            ["Article 3 - Declarations", "Vous vous engagez a ne publier que des declarations veridiques. Toute declaration frauduleuse pourra etre supprimee et le compte ferme."],
            ["Article 4 - Messagerie", "La messagerie est reservee a l&apos;organisation de la restitution des documents. Toute utilisation abusive (spam, harcelement) sera sanctionnee."],
            ["Article 5 - Responsabilite", "RetrouveMoi Benin agit comme intermediaire. La plateforme ne garantit pas la restitution des documents et ne peut etre tenue responsable des echanges."],
            ["Article 6 - Restitution", "La restitution d&apos;un document est TOUJOURS gratuite via cette plateforme. Toute demande de paiement est interdite et doit etre signalee."],
          ].map(([title, content]) => (
            <Card key={title}>
              <CardHeader>
                <CardTitle className="text-lg">{title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-gray-500">{content}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
