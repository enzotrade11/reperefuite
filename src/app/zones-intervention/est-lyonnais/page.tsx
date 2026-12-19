import { Metadata } from 'next'
import MiddleCTA from '@/components/sections/MiddleCTA'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Image from 'next/image'

export const metadata: Metadata = {
  title: "Recherche de Fuite - Est Lyonnais : Vénissieux, Saint-Pierre-de-Chandieu, Bron | RepereFuite",
  description: "Intervention rapide pour recherche de fuite sans destruction dans l'Est Lyonnais : fuite enterrée après compteur à Saint-Pierre-de-Chandieu (69780), toiture-terrasse à Vénissieux (69200), Bron, Saint-Priest, Meyzieu et Genas.",
}

export default function EstLyonnaisPage() {
  return (
    <>
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/zones-intervention" className="inline-flex items-center text-primary hover:text-primary/80 font-medium mb-8 transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" /> Retour aux zones d'intervention
          </Link>
          
          <div className="max-w-3xl mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Intervention dans l'Est Lyonnais
            </h1>
            <div className="prose prose-lg text-gray-600">
              <p>
                RepereFuite intervient rapidement dans tout l'Est Lyonnais pour vos besoins en recherche de fuite sans destruction.
                Que ce soit pour une habitation, une piscine ou une canalisation enterrée, nos techniciens sont équipés des dernières technologies non destructives adaptées à votre environnement.
              </p>

              {/* Intervention Chassieu */}
              <div className="mt-12 overflow-hidden rounded-2xl shadow-md border border-gray-100 bg-white">
                <Image
                  src="/images/intervention-chassieu-canalisation-interieure.jpg"
                  alt="Recherche de fuite canalisation intérieure par écoute acoustique Sewerin à Chassieu (69680)"
                  width={800}
                  height={600}
                  className="w-full h-64 md:h-80 object-cover m-0 hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 800px"
                  quality={80}
                />
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-4 font-sora">
                    Recherche de fuite canalisation intérieure à Chassieu (69680)
                  </h2>
                  <p className="mt-0">
                    RepereFuite.fr est intervenu à <strong>Chassieu (69680)</strong> pour une{' '}
                    <Link href="/recherche-fuite-habitation" className="text-secondary font-medium hover:underline">
                      recherche de fuite sur canalisation intérieure
                    </Link>{' '}
                    dans une salle de bain. Grâce à notre détecteur électro-acoustique professionnel <strong>Sewerin</strong> appliqué directement sur la robinetterie (mitigeur de douche), nous avons localisé précisément l&apos;origine de la fuite derrière la cloison, sur la{' '}
                    <Link href="/fuite-sous-dalle-encastree" className="text-secondary font-medium hover:underline">
                      canalisation encastrée
                    </Link>
                    , sans casser le carrelage.
                  </p>
                  <p>
                    Nous intervenons rapidement à <strong>Chassieu</strong> et dans les communes voisines : <strong>Genas</strong>, <strong>Bron</strong>, <strong>Décines-Charpieu</strong>, <strong>Meyzieu</strong>, <strong>Saint-Priest</strong>, <strong>Vaulx-en-Velin</strong> et <strong>Villeurbanne</strong>.
                  </p>

                  <ul className="list-none pl-0 space-y-3 my-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🎧</span>
                      <div>
                        <strong>Écoute électro-acoustique :</strong>{' '}
                        <Link href="/methodes-recherche-fuite" className="text-secondary font-medium hover:underline">
                          Détection non destructive
                        </Link>{' '}
                        à travers les murs et cloisons pour cibler le point de fuite exact.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">✅</span>
                      <div>
                        <strong>Zéro démolition inutile :</strong> Votre plombier n&apos;ouvre que la zone marquée, pour une réparation rapide et économique.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📑</span>
                      <div>
                        <strong>Rapport pour les assurances :</strong> Un rapport technique détaillé avec photos vous est remis pour votre dossier sinistre (MRH /{' '}
                        <Link href="/degat-des-eaux-appartement" className="text-secondary font-medium hover:underline">
                          dégât des eaux
                        </Link>
                        ).
                      </div>
                    </li>
                  </ul>

                  <p className="font-semibold text-gray-800 mb-0">
                    📞 Fuite d&apos;eau intérieure à Chassieu, Genas ou Bron ?{' '}
                    <Link href="/contact" className="text-accent underline font-bold hover:text-red-600 transition-colors">
                      Contactez-nous pour un diagnostic rapide
                    </Link>
                  </p>
                </div>
              </div>

              {/* Intervention Jonage */}
              <div className="mt-12 overflow-hidden rounded-2xl shadow-md border border-gray-100 bg-white">
                <Image
                  src="/images/intervention-jonage-canalisation-copropriete.jpg"
                  alt="Recherche de fuite canalisation enterrée après compteur d'eau en copropriété à Jonage (69330)"
                  width={750}
                  height={1000}
                  className="w-full h-64 md:h-80 object-cover m-0 hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 800px"
                  quality={75}
                />
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-4 font-sora">
                    Recherche de fuite canalisation enterrée en copropriété à Jonage (69330)
                  </h2>
                  <p className="mt-0">
                    RepereFuite.fr est intervenu dans une <strong>copropriété à Jonage (69330)</strong> pour une{' '}
                    <Link href="/recherche-fuite-canalisation-enterree" className="text-secondary font-medium hover:underline">
                      recherche de fuite sur canalisation enterrée
                    </Link>{' '}
                    après compteur d&apos;eau. Suite à une{' '}
                    <Link href="/surconsommation-eau-facture-elevee" className="text-secondary font-medium hover:underline">
                      surconsommation d&apos;eau anormale
                    </Link>{' '}
                    constatée au niveau du regard extérieur, nous avons isolé et localisé la fuite sans tranchée ni terrassement inutile.
                  </p>
                  <p>
                    Nous intervenons rapidement à <strong>Jonage</strong> et dans les communes voisines : <strong>Meyzieu</strong>, <strong>Décines-Charpieu</strong>, <strong>Pusignan</strong>, <strong>Jons</strong>, <strong>Genas</strong>, <strong>Chassieu</strong>, <strong>Beynost</strong> et <strong>Miribel</strong>.
                  </p>

                  <ul className="list-none pl-0 space-y-3 my-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">💨</span>
                      <div>
                        <strong>Détection sans casse :</strong> Contrôle du réseau après compteur par{' '}
                        <Link href="/methodes-recherche-fuite" className="text-secondary font-medium hover:underline">
                          gaz traceur et écoute électro-acoustique
                        </Link>{' '}
                        pour cibler l&apos;emplacement exact sous terre ou sous enrobé.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🏢</span>
                      <div>
                        <strong>Spécial copropriété &amp; syndic :</strong> Localisation précise évitant de creuser l&apos;ensemble des parties communes ou des espaces verts.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📑</span>
                      <div>
                        <strong>Rapport assurance &amp; dégrèvement :</strong> Dossier technique complet avec photos remis au syndic pour l&apos;assurance et la réparation ciblée.
                      </div>
                    </li>
                  </ul>

                  <p className="font-semibold text-gray-800 mb-0">
                    📞 Fuite après compteur ou réseau enterré à Jonage, Meyzieu ou Pusignan ?{' '}
                    <Link href="/contact" className="text-accent underline font-bold hover:text-red-600 transition-colors">
                      Contactez-nous pour un diagnostic rapide
                    </Link>
                  </p>
                </div>
              </div>
              
              <div className="mt-12 overflow-hidden rounded-2xl shadow-md border border-gray-100 bg-white">
                <Image
                  src="/images/intervention-bron-toiture.jpg"
                  alt="Intervention recherche de fuite toiture terrasse à Bron (69500)"
                  width={800}
                  height={600}
                  className="w-full h-64 md:h-80 object-cover m-0 hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 800px"
                  quality={80}
                />
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-4 font-sora">
                    Recherche de fuite sur toiture terrasse à Bron (69500)
                  </h2>
                  <p className="mt-0">
                    Nouvelle intervention réussie pour RepereFuite.fr ! Nous avons été sollicités pour une infiltration d'eau complexe sur une <Link href="/recherche-fuite-terrasse-lyon" className="text-secondary font-medium hover:underline">toiture terrasse</Link> dans la commune de Bron.
                  </p>
                  <p>
                    Grâce à l'utilisation de colorants traceurs (fluorescéine) et à une inspection minutieuse, nous avons localisé avec précision une fissure critique dans le revêtement d'étanchéité, invisible à l'œil nu.
                  </p>
                  
                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">Pourquoi nous choisir à Bron ?</h3>
                  <ul className="list-none pl-0 space-y-4 my-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">✅</span> 
                      <div>
                        <strong>Diagnostic sans casse :</strong> Nous trouvons l'origine sans dégrader votre toit grâce à <Link href="/methodes-recherche-fuite" className="text-secondary font-medium hover:underline">nos méthodes expertes</Link>.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">✅</span> 
                      <div>
                        <strong>Expertise locale :</strong> Intervention très rapide sur Bron, Chassieu, Saint-Priest et tout l'Est Lyonnais.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">✅</span> 
                      <div>
                        <strong>Rapport détaillé :</strong> Un document complet vous est remis pour votre assurance afin de déclencher les <Link href="/diagnostic-humidite" className="text-secondary font-medium hover:underline">réparations suite à l'infiltration</Link>.
                      </div>
                    </li>
                  </ul>
                  
                  <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 mb-6 text-gray-800 font-medium">
                    Ne laissez pas une infiltration d'eau dégrader votre plafond ou votre isolation. Une détection précise limite grandement les coûts de réparation.
                  </div>
                  
                  <p className="font-semibold text-gray-800 mb-0 flex items-center gap-2">
                    📞 Besoin d'un diagnostic à Bron ? <Link href="/contact" className="text-accent underline font-bold hover:text-red-600 transition-colors">Cliquez ici pour nous appeler !</Link>
                  </p>
                </div>
              </div>

              {/* Intervention Meyzieu */}
              <div className="mt-12 overflow-hidden rounded-2xl shadow-md border border-gray-100 bg-white">
                <Image
                  src="/images/intervention-meyzieu-canalisation.jpg"
                  alt="Recherche de fuite canalisation enterrée à Meyzieu (69330)"
                  width={800}
                  height={600}
                  className="w-full h-64 md:h-80 object-cover m-0 hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 800px"
                  quality={80}
                />
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-4 font-sora">
                    🔍 Recherche de fuite canalisation enterrée à Meyzieu (69330)
                  </h2>
                  <p className="mt-0">
                    Votre facture d'eau s'envole ou votre terrain s'affaisse ? RepereFuite.fr intervient en urgence à Meyzieu pour localiser vos fuites invisibles sous terre, sans rien casser !
                  </p>
                  <p>
                    Spécialistes des <Link href="/recherche-fuite-canalisation-enterree" className="text-secondary font-medium hover:underline">canalisations enterrées</Link> dans l'Est Lyonnais, nous utilisons des technologies de pointe pour un diagnostic ultra-précis :
                  </p>
                  
                  <ul className="list-none pl-0 space-y-4 my-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">💨</span> 
                      <div>
                        <strong>Gaz traceur :</strong> Injection (Azote-Hydrogène) pour les <Link href="/methodes-recherche-fuite" className="text-secondary font-medium hover:underline">fuites indétectables</Link>.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🎧</span> 
                      <div>
                        <strong>Corrélation acoustique :</strong> Pour écouter le sol et cibler le point de rupture avec précision.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📹</span> 
                      <div>
                        <strong>Caméra endoscopique :</strong> Pour l'inspection vidéo interne de vos évacuations.
                      </div>
                    </li>
                  </ul>
                  
                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">Pourquoi nous appeler à Meyzieu ?</h3>
                  <ul className="list-none pl-0 space-y-4 my-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">💰</span> 
                      <div>
                        <strong>Économie :</strong> On ne creuse qu'au bon endroit. Pas besoin de retourner tout votre jardin ou de casser votre belle terrasse !
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📍</span> 
                      <div>
                        <strong>Secteur :</strong> Intervention rapide sur Meyzieu, Décines, Jonage et Genas.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📑</span> 
                      <div>
                        <strong>Assurance :</strong> Nous fournissons un rapport d’expertise complet pour votre prise en charge sinistre (valable pour votre <Link href="/contact" className="text-secondary font-medium hover:underline">assurance</Link>).
                      </div>
                    </li>
                  </ul>
                  
                  <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 mb-6 text-gray-800 font-medium">
                    Ne laissez pas l'eau gaspiller votre argent. Faites appel au savoir-faire de RepereFuite.fr.
                  </div>
                  
                  <p className="font-semibold text-gray-800 mb-0 flex items-center gap-2">
                    📞 <Link href="/contact" className="text-accent underline font-bold hover:text-red-600 transition-colors">Contactez-nous pour un devis ou une intervention immédiate !</Link>
                  </p>
                </div>
              </div>
              
              {/* Intervention Décines */}
              <div className="mt-12 overflow-hidden rounded-2xl shadow-md border border-gray-100 bg-white">
                <Image
                  src="/images/intervention-decines-fuite.jpg"
                  alt="Intervention fuite d'eau enterrée à Décines-Charpieu (69150)"
                  width={800}
                  height={600}
                  className="w-full h-64 md:h-80 object-cover m-0 hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 800px"
                  quality={80}
                />
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-4 font-sora">
                    🛑 Stop au gaspillage : Localisez votre fuite enterrée à Décines-Charpieu (69150) sans rien casser !
                  </h2>
                  <p className="mt-0">
                    Votre compteur d'eau s'affole ou une zone humide apparaît dans votre jardin ? Une <Link href="/recherche-fuite-canalisation-enterree" className="text-secondary font-medium hover:underline">fuite invisible sous terre</Link> est une bombe à retardement pour votre portefeuille et vos fondations.
                  </p>
                  <p>
                    Récemment intervenus avec succès à Décines, les experts de RepereFuite.fr ont sécurisé des installations en localisant des fuites complexes sans aucune destruction. Notre savoir-faire ne s'arrête pas aux frontières de la ville : nous déployons notre arsenal technologique à Décines-Charpieu, mais aussi dans toutes les communes voisines comme Villeurbanne, Vaulx-en-Velin et Meyzieu.
                  </p>
                  
                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🎯 Pourquoi sommes-nous les leaders de la détection dans l'Est Lyonnais ?</h3>
                  <p className="mb-4">
                    Casser au hasard est une erreur coûteuse. Nous utilisons des technologies de pointe pour un <Link href="/methodes-recherche-fuite" className="text-secondary font-medium hover:underline">diagnostic chirurgical</Link> :
                  </p>
                  
                  <ul className="list-none pl-0 space-y-4 mb-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">⚡</span> 
                      <div>
                        <strong>Gaz Traceur haute précision :</strong> Pour détecter l'indétectable sous dalle béton ou bitume.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🎧</span> 
                      <div>
                        <strong>Corrélation Acoustique :</strong> Nous écoutons le sol pour cibler le point de rupture exact.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">👁️</span> 
                      <div>
                        <strong>Inspection Vidéo HD :</strong> Une immersion totale dans vos canalisations pour voir l'invisible.
                      </div>
                    </li>
                  </ul>
                  
                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">💎 Le contrat RepereFuite.fr : Proximité et Expertise</h3>
                  <p className="mb-4">
                    Basés au cœur de votre secteur, nous quadrillons l'Est Lyonnais pour une réactivité maximale. En nous choisissant, vous obtenez :
                  </p>
                  
                  <ul className="list-none pl-0 space-y-4 mb-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📍</span> 
                      <div>
                        <strong>Une précision millimétrée :</strong> On localise, vous réparez à moindre frais. Pas de tranchées inutiles dans votre jardin !
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📑</span> 
                      <div>
                        <strong>Un rapport blindé pour l'assurance :</strong> Nous fournissons un dossier technique complet. Vos frais de recherche sont souvent remboursés à 100% par votre <Link href="/contact" className="text-secondary font-medium hover:underline">assurance habitation</Link> !
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🚀</span> 
                      <div>
                        <strong>Rayonnement Local :</strong> Que vous soyez à Décines, Meyzieu, Villeurbanne ou Vaulx-en-Velin, nous sommes chez vous en un temps record.
                      </div>
                    </li>
                  </ul>

                  <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 mb-6 text-gray-800 font-medium">
                    🔥 Ne laissez pas l'eau gagner du terrain ! Intervention immédiate à Décines et dans tout l'Est Lyonnais.
                  </div>
                  
                  <p className="font-semibold text-gray-800 mb-0 flex items-center gap-2">
                    📞 <Link href="/contact" className="text-accent underline font-bold hover:text-red-600 transition-colors">Appelez maintenant pour une intervention | Diagnostic expert – Rapport officiel</Link>
                  </p>
                </div>
              </div>

              {/* Intervention Vaulx-en-Velin */}
              <div className="mt-12 overflow-hidden rounded-2xl shadow-md border border-gray-100 bg-white">
                <Image
                  src="/images/intervention-vaulx-piscine.jpg"
                  alt="Intervention recherche de fuite piscine à Vaulx-en-Velin"
                  width={800}
                  height={600}
                  className="w-full h-64 md:h-80 object-cover m-0 hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 800px"
                  quality={80}
                />
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-4 font-sora">
                    🏊 Plongez l'esprit tranquille : Recherche de fuite Piscine à Vaulx-en-Velin (69120)
                  </h2>
                  <p className="mt-0">
                    Une baisse anormale du niveau d'eau de votre bassin vous inquiète ? L'équipe de RepereFuite.fr, historiquement basée à Vaulx-en-Velin, est récemment intervenue pour résoudre un cas critique de <Link href="/recherche-fuite-piscine" className="text-secondary font-medium hover:underline">fuite d'eau sur une piscine</Link> résidentielle de la commune.
                  </p>
                  <p>
                    En tant qu'acteurs locaux incontournables, nous mettons toute notre expertise en <Link href="/methodes-recherche-fuite" className="text-secondary font-medium hover:underline">recherche de fuite non destructive</Link> au profit de nos voisins Vaudais et grands Lyonnais. Notre but ? Sauver vos installations aquatiques avant de coûteux travaux de démolition.
                  </p>
                  
                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🔬 Des technologies de pointe certifiées Zéro Casse</h3>
                  <p className="mb-4">
                    Que vous possédiez une piscine béton, coque ou liner, nous préservons vos abords et votre terrasse. Nos techniciens qualifiés déploient des méthodes infaillibles :
                  </p>
                  
                  <ul className="list-none pl-0 space-y-4 mb-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">💦</span> 
                      <div>
                        <strong>Mise sous pression :</strong> Contrôle ciblé des bondes de fond, refoulements et skimmers pour repérer ou exclure toute <Link href="/recherche-fuite-canalisation-enterree" className="text-secondary font-medium hover:underline">fuite de canalisation enterrée</Link>.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">💨</span> 
                      <div>
                        <strong>Détection sous plage au Gaz Traceur :</strong> Injection sécurisée pour isoler les ruptures de réseaux invisibles cachées sous les margelles et le carrelage.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🎧</span> 
                      <div>
                        <strong>Détection Ultrasonique :</strong> Une écoute ultra-sensible capable de capter avec précision les sifflements d'eau à travers les parois.
                      </div>
                    </li>
                  </ul>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🏆 L'Avantage RepereFuite.fr à Vaulx-en-Velin</h3>
                  <ul className="list-none pl-0 space-y-4 mb-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📍</span> 
                      <div>
                        <strong>L'Ultra-Proximité :</strong> Notre siège étant situé à Vaulx-en-Velin, nous vous garantissons une réactivité exceptionnelle sur votre secteur et dans tout l'Est Lyonnais !
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📑</span> 
                      <div>
                        <strong>Rapport officiel pour Assurance :</strong> A l'issue du constat, un rapport technique complet vous est fourni. Il facilitera vos démarches et la prise en charge par votre <Link href="/contact" className="text-secondary font-medium hover:underline">assurance habitation</Link>.
                      </div>
                    </li>
                  </ul>

                  <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 mb-6 text-gray-800 font-medium">
                    🔥 N'attendez pas de voir votre facture d'eau s'envoler ou la terre s'affaisser ! Un diagnostic rapide préserve la structure de votre terrasse.
                  </div>
                  
                  <p className="font-semibold text-gray-800 mb-0 flex items-center gap-2">
                    📞 <Link href="/contact" className="text-accent underline font-bold hover:text-red-600 transition-colors">Contactez de suite votre expert local (Vaulx-en-Velin) pour une intervention rapide !</Link>
                  </p>
                </div>
              </div>

              {/* Intervention Pusignan */}
              <div className="mt-12 overflow-hidden rounded-2xl shadow-md border border-gray-100 bg-white">
                <Image
                  src="/images/intervention-pusignan-skimmer.jpg"
                  alt="Skimmer fissuré détecté lors d'une recherche de fuite piscine à Pusignan (01150)"
                  width={800}
                  height={600}
                  className="w-full h-64 md:h-80 object-cover m-0 hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 800px"
                  quality={80}
                />
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-4 font-sora">
                    🏊 Recherche de fuite piscine à Pusignan (69330)
                  </h2>
                  <p className="mt-0">
                    Votre piscine perd de l'eau sans raison apparente ? RepereFuite.fr est intervenu à Pusignan (69330) pour localiser l'origine d'une fuite sur un bassin résidentiel. Le coupable : un <strong>skimmer fissuré</strong>, invisible à l'œil nu, détecté grâce à nos colorants traceurs fluorescents.
                  </p>
                  <p>
                    La fissure — clairement visible sur la photo ci-dessus grâce à la fluorescéine jaune — provoquait une perte d'eau constante, jour et nuit. Sans diagnostic précis, ce type de fuite peut passer des mois inaperçu et entraîner des dégâts importants autour du bassin.
                  </p>
                  <p>
                    Nous intervenons régulièrement à Pusignan et dans toutes les communes proches : <strong>Jonage</strong>, <strong>Meyzieu</strong>, <strong>Genas</strong>, <strong>Colombier-Saugnieu</strong> et <strong>Saint-Laurent-de-Mure</strong>. Une fuite de piscine dans ce secteur ? On est chez vous rapidement.
                  </p>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🔬 Comment on a trouvé la fuite ?</h3>
                  <ul className="list-none pl-0 space-y-4 my-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">💧</span>
                      <div>
                        <strong>Test colorant traceur :</strong> Injection de fluorescéine pour révéler visuellement le trajet de la fuite sur le skimmer.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">💨</span>
                      <div>
                        <strong>Mise sous pression :</strong> Contrôle de l'étanchéité des canalisations reliées au skimmer pour confirmer l'origine exacte.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📑</span>
                      <div>
                        <strong>Rapport détaillé :</strong> Un compte-rendu complet remis au propriétaire, avec photos et localisation précise, pour faciliter la réparation.
                      </div>
                    </li>
                  </ul>

                  <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 mb-6 text-gray-800 font-medium">
                    💡 Une fuite de piscine non détectée peut coûter plusieurs centaines de litres par jour. Un diagnostic rapide, c'est une réparation ciblée — et une facture d'eau maîtrisée.
                  </div>

                  <p className="font-semibold text-gray-800 mb-0 flex items-center gap-2">
                    📞 Piscine qui se vide à Pusignan, Jonage ou Meyzieu ? <Link href="/contact" className="text-accent underline font-bold hover:text-red-600 transition-colors">Contactez-nous pour un diagnostic rapide !</Link>
                  </p>
                </div>
              </div>
              {/* Intervention Est Lyonnais — Infiltration toiture-terrasse */}
              <div className="mt-12 overflow-hidden rounded-2xl shadow-md border border-gray-100 bg-white">
                <Image
                  src="/images/intervention-est-lyon-toiture-terrasse.jpg"
                  alt="Infiltration d'eau sur toiture-terrasse à Vénissieux (69200) : déchirure de la bande de solin et ancien joint mastic fissuré"
                  width={768}
                  height={1024}
                  className="w-full h-72 md:h-96 object-cover object-center m-0 hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 800px"
                  quality={75}
                />
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-4 font-sora">
                    🏢 Recherche de Fuite d&apos;Eau &amp; Infiltration sur Toiture-Terrasse à Vénissieux (69200)
                  </h2>
                  <p className="mt-0">
                    Des auréoles au plafond après une averse, de la peinture qui cloque ou une humidité persistante sous un toit plat ? Sur une <strong>toiture-terrasse</strong>, l&apos;eau peut parcourir plusieurs mètres sous l&apos;isolant avant d&apos;apparaître à l&apos;intérieur. RepereFuite.fr intervient dans tout l&apos;<strong>Est Lyonnais</strong> pour réaliser une{' '}
                    <Link href="/recherche-fuite-terrasse-lyon" className="text-secondary font-medium hover:underline">
                      recherche de fuite sur toiture-terrasse
                    </Link>{' '}
                    et un{' '}
                    <Link href="/diagnostic-infiltration-toiture" className="text-secondary font-medium hover:underline">
                      diagnostic d&apos;infiltration toiture
                    </Link>{' '}
                    précis et sans destruction.
                  </p>
                  <p className="mb-6">
                    Comme illustré sur la photo ci-dessus, notre inspection technique a permis de mettre en évidence la cause directe du sinistre : une <strong>déchirure sur la bande de solin plissée (relevé d&apos;étanchéité)</strong> au niveau d&apos;un ancien colmatage au mastic dégradé et fissuré. Ce type de point faible laisse s&apos;infiltrer les eaux pluviales directement dans la structure et provoque à terme un{' '}
                    <Link href="/degat-des-eaux-appartement" className="text-secondary font-medium hover:underline">
                      dégât des eaux
                    </Link>{' '}
                    à l&apos;intérieur du bâtiment.
                  </p>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🔍 Comment localisons-nous une infiltration sur toiture-terrasse ?</h3>
                  <p className="mb-4">
                    Pour identifier le point d&apos;entrée exact de l&apos;eau sur un toit-terrasse accessible ou inaccessible, nous combinons plusieurs{' '}
                    <Link href="/methodes-recherche-fuite" className="text-secondary font-medium hover:underline">
                      méthodes de recherche de fuite sans casse
                    </Link>{' '}
                    :
                  </p>
                  <ul className="list-none pl-0 space-y-4 my-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🔎</span>
                      <div>
                        <strong>Inspection visuelle des points singuliers :</strong> Contrôle minutieux des solins, relevés d&apos;étanchéité, acrotères, couvertines, lanterneaux et naissances d&apos;eaux pluviales (EP).
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🟢</span>
                      <div>
                        <strong>Mise en eau &amp; colorant traceur (fluorescéine) :</strong> Test par zones pour reproduire la pluie et visualiser le cheminement exact de l&apos;infiltration.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">💨</span>
                      <div>
                        <strong>Test fumigène (générateur de fumée) :</strong> Injection d&apos;une fumée sèche et inoffensive sous la membrane pour repérer les micro-fissures, déchirures ou raccords non étanches.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🌡️</span>
                      <div>
                        <strong>Caméra thermique &amp; humidimètre :</strong>{' '}
                        <Link href="/diagnostic-humidite" className="text-secondary font-medium hover:underline">
                          Diagnostic humidité
                        </Link>{' '}
                        des plafonds et de l&apos;isolant pour mesurer l&apos;étendue des zones gorgées d&apos;eau.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📑</span>
                      <div>
                        <strong>Rapport d&apos;expertise assurance :</strong> Dossier complet avec photos annotées (comme la déchirure du solin ci-dessus) pour guider l&apos;étancheur et faciliter la prise en charge par votre{' '}
                        <Link href="/contact" className="text-secondary font-medium hover:underline">
                          assurance habitation ou syndic
                        </Link>.
                      </div>
                    </li>
                  </ul>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">📍 Nos interventions toiture-terrasse dans l&apos;Est Lyonnais</h3>
                  <p className="mb-6">
                    Nous intervenons rapidement pour les particuliers, entreprises et copropriétés à <strong>Vénissieux (69200)</strong> et dans tout l&apos;Est Lyonnais : <strong>Bron</strong>, <strong>Saint-Priest</strong>, <strong>Chassieu</strong>, <strong>Genas</strong>, <strong>Décines-Charpieu</strong>, <strong>Meyzieu</strong>, <strong>Vaulx-en-Velin</strong>, <strong>Villeurbanne</strong>, <strong>Jonage</strong>, <strong>Pusignan</strong>, <strong>Corbas</strong> et <strong>Mions</strong> — aussi bien pour une infiltration toiture que pour une{' '}
                    <Link href="/recherche-fuite-habitation" className="text-secondary font-medium hover:underline">
                      recherche de fuite en habitation
                    </Link>.
                  </p>

                  <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 mb-6 text-gray-800 font-medium">
                    ⚠️ Une petite déchirure de solin ou un joint mastic fissuré suffit à gorger d&apos;eau l&apos;isolant d&apos;une toiture-terrasse. Un diagnostic ciblé évite la réfection complète de l&apos;étanchéité.
                  </div>

                  <p className="font-semibold text-gray-800 mb-0 flex items-center gap-2">
                    📞 Infiltration toiture-terrasse à Vénissieux ou dans l&apos;Est Lyonnais ?{' '}
                    <Link href="/contact" className="text-accent underline font-bold hover:text-red-600 transition-colors">
                      Contactez RepereFuite au 07.85.43.24.08 !
                    </Link>
                  </p>
                </div>
              </div>

              {/* Intervention Saint-Pierre-de-Chandieu — Fuite enterrée après compteur */}
              <div className="mt-12 overflow-hidden rounded-2xl shadow-md border border-gray-100 bg-white">
                <Image
                  src="/images/intervention-saint-pierre-de-chandieu-fuite-enterree.jpg"
                  alt="Marquage au sol à 0,80 m de profondeur suite à une recherche de fuite enterrée après compteur à Saint-Pierre-de-Chandieu (69780)"
                  width={600}
                  height={800}
                  className="w-full h-72 md:h-96 object-cover object-[50%_55%] m-0 hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 800px"
                  quality={70}
                />
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-4 font-sora">
                    📍 Recherche de Fuite Enterrée après Compteur à Saint-Pierre-de-Chandieu (69780)
                  </h2>
                  <p className="mt-0">
                    Une <strong>surconsommation d&apos;eau</strong> détectée par votre distributeur, un compteur qui continue de tourner robinets fermés ou un affaissement d&apos;enrobé ? RepereFuite.fr est intervenu à <strong>Saint-Pierre-de-Chandieu (69780)</strong> pour une{' '}
                    <Link href="/recherche-fuite-canalisation-enterree" className="text-secondary font-medium hover:underline">
                      recherche de fuite sur canalisation enterrée après compteur
                    </Link>{' '}
                    suite à une{' '}
                    <Link href="/surconsommation-eau-facture-elevee" className="text-secondary font-medium hover:underline">
                      facture d&apos;eau anormalement élevée
                    </Link>.
                  </p>
                  <p className="mb-6">
                    Comme visible sur la photo ci-dessus, notre technicien a localisé et <strong>marqué à la peinture blanche</strong> la zone exacte de la fuite sous l&apos;allée en enrobé, à une profondeur de <strong>0,80&nbsp;mètre</strong>. Ce ciblage précis grâce à nos{' '}
                    <Link href="/methodes-recherche-fuite" className="text-secondary font-medium hover:underline">
                      méthodes non destructives
                    </Link>{' '}
                    évite de casser toute l&apos;entrée de la propriété et réduit considérablement le coût des travaux de terrassement et de réparation.
                  </p>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🔍 Comment localisons-nous une fuite enterrée sous enrobé ?</h3>
                  <ul className="list-none pl-0 space-y-4 my-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📡</span>
                      <div>
                        <strong>Traçage électromagnétique du réseau :</strong> Repérage du tracé exact et de la profondeur de la conduite d&apos;alimentation entre le compteur et l&apos;habitation (ici 0,80&nbsp;m).
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">💨</span>
                      <div>
                        <strong>Gaz traceur (azote-hydrogène) :</strong> Injection dans la canalisation isolée pour détecter précisément le point de sortie du gaz à travers le bitume, le béton ou la terre.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🎧</span>
                      <div>
                        <strong>Écoute acoustique au sol :</strong> Confirmation de la position exacte de la rupture sur le tuyau sous pression avant le marquage au sol.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📑</span>
                      <div>
                        <strong>Rapport technique &amp; loi Warsmann :</strong> Remise d&apos;un rapport complet avec photos et plan de localisation pour votre plombier, votre{' '}
                        <Link href="/contact" className="text-secondary font-medium hover:underline">
                          assurance habitation
                        </Link>{' '}
                        et votre demande de dégrèvement de facture d&apos;eau.
                      </div>
                    </li>
                  </ul>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🏘️ Intervention à Saint-Pierre-de-Chandieu et communes voisines</h3>
                  <p className="mb-6">
                    Nous intervenons rapidement à <strong>Saint-Pierre-de-Chandieu (69780)</strong> et dans toutes les communes alentour de l&apos;Est Lyonnais et du Nord-Isère : <strong>Mions</strong>, <strong>Toussieu</strong>, <strong>Corbas</strong>, <strong>Saint-Priest</strong>, <strong>Saint-Bonnet-de-Mure</strong>, <strong>Saint-Laurent-de-Mure</strong>, <strong>Chaponnay</strong>, <strong>Feyzin</strong>, <strong>Heyrieux</strong>, <strong>Valencin</strong> et <strong>Grenay</strong>.
                  </p>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🛠️ Toutes nos prestations de recherche de fuite</h3>
                  <p className="mb-4">
                    RepereFuite.fr couvre l&apos;ensemble des besoins de détection sans casse pour les particuliers, syndics et entreprises :
                  </p>
                  <ul className="list-none pl-0 grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-base">
                    <li>• <Link href="/recherche-fuite-canalisation-enterree" className="text-secondary font-medium hover:underline">Canalisation enterrée</Link></li>
                    <li>• <Link href="/surconsommation-eau-facture-elevee" className="text-secondary font-medium hover:underline">Surconsommation &amp; facture élevée</Link></li>
                    <li>• <Link href="/recherche-fuite-habitation" className="text-secondary font-medium hover:underline">Recherche de fuite habitation</Link></li>
                    <li>• <Link href="/fuite-sous-dalle-encastree" className="text-secondary font-medium hover:underline">Fuite sous dalle &amp; encastrée</Link></li>
                    <li>• <Link href="/recherche-fuite-chauffage" className="text-secondary font-medium hover:underline">Recherche de fuite chauffage</Link></li>
                    <li>• <Link href="/degat-des-eaux-appartement" className="text-secondary font-medium hover:underline">Dégât des eaux appartement</Link></li>
                    <li>• <Link href="/diagnostic-humidite" className="text-secondary font-medium hover:underline">Diagnostic humidité</Link></li>
                    <li>• <Link href="/diagnostic-infiltration-toiture" className="text-secondary font-medium hover:underline">Infiltration toiture</Link></li>
                    <li>• <Link href="/recherche-fuite-terrasse-lyon" className="text-secondary font-medium hover:underline">Fuite terrasse &amp; toit plat</Link></li>
                    <li>• <Link href="/recherche-fuite-piscine" className="text-secondary font-medium hover:underline">Recherche de fuite piscine</Link></li>
                    <li>• <Link href="/detection-fuite-piscine-enterree" className="text-secondary font-medium hover:underline">Canalisation piscine enterrée</Link></li>
                    <li>• <Link href="/detection-fuite-piscine-lyon" className="text-secondary font-medium hover:underline">Détection fuite piscine Lyon</Link></li>
                    <li>• <Link href="/methodes-recherche-fuite" className="text-secondary font-medium hover:underline">Nos méthodes sans destruction</Link></li>
                    <li>• <Link href="/contact" className="text-secondary font-medium hover:underline">Demande de devis / intervention</Link></li>
                  </ul>

                  <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 mb-6 text-gray-800 font-medium">
                    💧 Fuite après compteur suspectée à Saint-Pierre-de-Chandieu ? Ne détruisez pas votre allée au hasard : nous marquons le point de fouille exact pour une réparation rapide et économique.
                  </div>

                  <p className="font-semibold text-gray-800 mb-0 flex items-center gap-2">
                    📞 Besoin d&apos;un diagnostic à Saint-Pierre-de-Chandieu ou Mions ?{' '}
                    <Link href="/contact" className="text-accent underline font-bold hover:text-red-600 transition-colors">
                      Appelez RepereFuite au 07.85.43.24.08 !
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      
      <MiddleCTA />
    </>
  )
}
