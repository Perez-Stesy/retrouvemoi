import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function Confidentialite() {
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
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Politique de confidentialite</h1>

        <div className="flex flex-col gap-4">
          {[
            ["Donnees collectees", "Nous collectons : nom complet, numero de telephone, email (optionnel), et les declarations que vous publiez (type de document, nom, ville, numero de document)."],
            ["Utilisation", "Vos donnees sont utilisees uniquement pour : votre identification, l&apos;affichage de vos declarations, la messagerie entre utilisateurs, et l&apos;amelioration du service."],
            ["Partage", "Vos donnees ne sont jamais vendues ni partagees avec des tiers a des fins commerciales. Votre numero de telephone est visible publiquement sur vos declarations."],
            ["Securite", "Vos mots de passe sont haches (bcrypt). Les sessions sont securisees via des cookies httpOnly. Aucun stockage de mots de passe en clair."],
            ["Vos droits", "Conformement a la loi beninoise sur la protection des donnees personnelles (APDP), vous disposez d&apos;un droit d&apos;acces, de correction et de suppression de vos donnees."],
            ["Cookies", "Un cookie de session (httpOnly) est utilise pour maintenir votre connexion. Aucun cookie publicitaire n&apos;est utilise."],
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
