import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function MentionsLegales() {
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
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Mentions legales</h1>

        <div className="flex flex-col gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Editeur du site</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500">
                RetrouveMoi Benin est une plateforme citoyenne independante.
                Ce service n&apos;est lie a aucune institution gouvernementale.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Objet du service</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500">
                RetrouveMoi Benin met en relation les personnes ayant perdu un
                document officiel (CIP, passeport, permis de conduire, carte grise)
                avec celles qui l&apos;ont retrouve. Le service est gratuit.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Donnees personnelles</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500">
                Les donnees collectees (nom, telephone, email) sont utilisees
                uniquement pour le fonctionnement de la plateforme. Conformement
                a la loi beninoise sur la protection des donnees personnelles
                (APDP), vous disposez d&apos;un droit d&apos;acces, de correction
                et de suppression de vos donnees.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Contact</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-500">
                Pour toute question concernant vos donnees personnelles ou ce
                service, contactez-nous via la messagerie integree.
              </p>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
