import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Politique de confidentialité" };

export default function PrivacyPage() {
  return (
    <LegalPage title="Politique de" accent="confidentialité" intro="Comment vos données personnelles sont collectées et utilisées.">
      <div>
        <h2>Données collectées</h2>
        <p>
          Lorsque vous remplissez le formulaire de projet, les informations saisies (nom, e-mail, téléphone, description du projet)
          ne sont pas stockées sur ce site : elles sont transmises directement par WhatsApp ou par e-mail, selon votre choix.
        </p>
      </div>
      <div>
        <h2>Utilisation</h2>
        <p>
          Ces informations servent uniquement à répondre à votre demande et à établir un devis. Elles ne sont jamais revendues
          ni transmises à des tiers.
        </p>
      </div>
      <div>
        <h2>Cookies et mesure d&apos;audience</h2>
        <p>
          Après votre accord, le conteneur Google Tag Manager charge les balises de mesure qui y sont configurées. Selon ces
          réglages, elles peuvent traiter les pages consultées, la durée de visite, le type d&apos;appareil et le pays d&apos;origine.
        </p>
        <p>
          Le conteneur ne se charge pas avant votre accord. Si vous le retirez ensuite, les balises Google reçoivent la mise à
          jour du consentement ; les balises tierces doivent être configurées séparément dans Google Tag Manager. Votre choix
          est conservé dans votre navigateur ; vous pouvez le modifier à tout moment avec le lien « Gérer les cookies » en bas
          de chaque page. Le site fonctionne normalement si vous refusez.
        </p>
        <p>Ce site n&apos;utilise aucun cookie publicitaire.</p>
      </div>
      <div>
        <h2>Vos droits</h2>
        <p>
          Vous pouvez demander l&apos;accès, la rectification ou la suppression de vos données à tout moment en écrivant à{" "}
          <a href={`mailto:${site.email}`} className="font-semibold text-primary hover:underline">
            {site.email}
          </a>
          .
        </p>
      </div>
    </LegalPage>
  );
}
