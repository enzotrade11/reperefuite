import { Metadata } from 'next'
import MiddleCTA from '@/components/sections/MiddleCTA'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Image from 'next/image'

export const metadata: Metadata = {
  title: "Recherche de Fuite - Nord de Lyon : Curis-au-Mont-d'Or, Cailloux, Rillieux | RepereFuite",
  description: "Intervention rapide pour recherche de fuite sans destruction au Nord de Lyon : fuite enterrée après compteur à Curis-au-Mont-d'Or (69250), Cailloux-sur-Fontaines (69270), piscine à Rillieux-la-Pape et Monts d'Or.",
}

export default function NordDeLyonPage() {
  return (
    <>
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/zones-intervention" className="inline-flex items-center text-primary hover:text-primary/80 font-medium mb-8 transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" /> Retour aux zones d'intervention
          </Link>
          
          <div className="max-w-3xl mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Intervention au Nord de Lyon
            </h1>
            <div className="prose prose-lg text-gray-600">
              <p>
                RepereFuite intervient rapidement dans toute la zone Nord de Lyon pour vos besoins en recherche de fuite sans destruction.
                Que ce soit pour une habitation, une piscine ou une canalisation enterrée, nos techniciens sont équipés des dernières technologies non destructives adaptées à votre environnement.
              </p>
              
              <div className="mt-12 overflow-hidden rounded-2xl shadow-md border border-gray-100 bg-white">
                <Image
                  src="/images/intervention-rillieux-piscine.jpg"
                  alt="Intervention recherche de fuite à Rillieux-la-Pape"
                  width={800}
                  height={600}
                  className="w-full h-64 md:h-80 object-cover m-0 hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 800px"
                  quality={80}
                />
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-4 font-sora">
                    🏊 Expert en Recherche de Fuite de Piscine à Rillieux-la-Pape (69140)
                  </h2>
                  <p className="mt-0">
                    Votre bassin perd un niveau d'eau anormal ? Vous suspectez une <Link href="/recherche-fuite-piscine" className="text-secondary font-medium hover:underline">baisse de pression dans votre circuit de filtration</Link> ? RepereFuite.fr vient de réaliser une expertise technique sur une piscine résidentielle à Rillieux-la-Pape, évitant ainsi au propriétaire des travaux de terrassement coûteux et inutiles.
                  </p>
                  <p>
                    Spécialistes du diagnostic de <Link href="/recherche-fuite-piscine" className="text-secondary font-medium hover:underline">fuite d'eau sur bassins et équipements de baignade</Link>, nous intervenons rapidement dans tout le Nord de Lyon : de Caluire-et-Cuire à Sathonay-Village, en passant par Fontaines-sur-Saône, Miribel et Cailloux-sur-Fontaines.
                  </p>
                  
                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🔍 Localisation de fuite sur bassin : Nos méthodes "Zéro Casse"</h3>
                  <p className="mb-4">
                    Une fuite sur une piscine peut provenir de multiples endroits. Nous inspectons chaque centimètre de votre installation grâce à des <Link href="/methodes-recherche-fuite" className="text-secondary font-medium hover:underline">outils de haute précision</Link> :
                  </p>
                  
                  <ul className="list-none pl-0 space-y-4 mb-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🔬</span> 
                      <div>
                        <strong>Test d'étanchéité des canalisations :</strong> Mise sous pression des circuits de refoulement, de la prise balai et du skimmer pour vérifier l'intégrité des tuyauteries enterrées.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🎧</span> 
                      <div>
                        <strong>Détection ultrasonique (Écoute acoustique) :</strong> Pour entendre les fuites d'eau sous les margelles ou derrière les parois du bassin.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">💨</span> 
                      <div>
                        <strong>Inspection par Gaz Traceur :</strong> Localisation millimétrée des micro-fissures sur les réseaux de filtration dissimulés sous les plages de piscine.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">👁️</span> 
                      <div>
                        <strong>Contrôle du liner et des pièces à sceller :</strong> Vérification des brides, des projecteurs et des skimmers pour détecter tout défaut d'étanchéité ou fissure de la structure.
                      </div>
                    </li>
                  </ul>
                  
                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🏆 Pourquoi choisir RepereFuite.fr dans le Nord Lyonnais ?</h3>
                  <ul className="list-none pl-0 space-y-4 mb-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🛠️</span> 
                      <div>
                        <strong>Expertise Multimarque :</strong> Que vous ayez une piscine coque, béton ou avec liner, nous adaptons notre matériel de détection.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📑</span> 
                      <div>
                        <strong>Rapport pour Assurance :</strong> Une fuite de piscine peut être liée à un mouvement de terrain. Notre rapport d'expertise détaillé est votre meilleur allié pour <Link href="/contact" className="text-secondary font-medium hover:underline">monter un dossier de sinistre</Link>.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📍</span> 
                      <div>
                        <strong>Proximité Immédiate :</strong> Nous connaissons parfaitement le secteur de Rillieux et du Val de Saône, garantissant une intervention sous 48h.
                      </div>
                    </li>
                  </ul>

                  <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 mb-6 text-gray-800 font-medium">
                    🔥 Ne laissez pas votre facture d'eau couler ! Sauvez votre saison de baignade à Rillieux-la-Pape et dans tout le 69.
                  </div>
                  
                  <p className="font-semibold text-gray-800 mb-0 flex items-center gap-2">
                    📞 <Link href="/contact" className="text-accent underline font-bold hover:text-red-600 transition-colors">Appelez votre technicien expert pour la recherche de fuite piscine</Link>
                  </p>
                </div>
              </div>
              {/* Intervention Villefranche-sur-Saône */}
              <div className="mt-12 overflow-hidden rounded-2xl shadow-md border border-gray-100 bg-white">
                <Image
                  src="/images/intervention-villefranche-solin.jpg"
                  alt="Solin défectueux détecté lors d'une recherche de fuite toiture à Villefranche-sur-Saône (69400)"
                  width={800}
                  height={600}
                  className="w-full h-64 md:h-80 object-cover m-0 hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 800px"
                  quality={80}
                />
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-4 font-sora">
                    🏠 Recherche de fuite toiture à Villefranche-sur-Saône (69400)
                  </h2>
                  <p className="mt-0">
                    Des taches d'humidité au plafond après chaque pluie ? RepereFuite.fr est intervenu à Villefranche-sur-Saône pour localiser une <Link href="/diagnostic-infiltration-toiture" className="text-secondary font-medium hover:underline">infiltration d'eau par la toiture</Link>. Le diagnostic a révélé un <strong>solin défectueux</strong> au pied d'une souche de cheminée — visible sur la photo grâce au colorant traceur vert.
                  </p>
                  <p>
                    Ce type de désordre est fréquent sur les maisons du secteur Beaujolais : le mortier de solin se décolle ou se fissure avec le temps, laissant l'eau s'infiltrer discrètement et abîmer la charpente, l'isolation et les plafonds.
                  </p>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🔬 Comment on a localisé l'infiltration ?</h3>
                  <ul className="list-none pl-0 space-y-4 my-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🎨</span>
                      <div>
                        <strong>Colorant traceur fluorescent :</strong> Injection au niveau des solins pour visualiser le cheminement exact de l'eau.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🌡️</span>
                      <div>
                        <strong>Thermographie infrarouge :</strong> Détection des zones humides cachées dans la charpente et sous la toiture, sans démontage.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📑</span>
                      <div>
                        <strong>Rapport d'expertise :</strong> Document complet remis avec photos géolocalisées, pour faciliter la prise en charge par votre <Link href="/contact" className="text-secondary font-medium hover:underline">assurance habitation</Link>.
                      </div>
                    </li>
                  </ul>

                  <p>
                    Nous intervenons à Villefranche-sur-Saône et dans toutes les communes proches : <strong>Limas</strong>, <strong>Gleizé</strong>, <strong>Arnas</strong>, <strong>Anse</strong> et <strong>Belleville-en-Beaujolais</strong>. Un secteur que nous connaissons bien pour ses toitures en tuiles canal et ses maisons anciennes.
                  </p>

                  <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 mb-6 text-gray-800 font-medium">
                    💡 Une infiltration non traitée peut rapidement endommager charpente, isolation et plafonds. Un diagnostic précis évite des travaux bien plus coûteux.
                  </div>

                  <p className="font-semibold text-gray-800 mb-0 flex items-center gap-2">
                    📞 Infiltration toiture à Villefranche, Limas ou Gleizé ? <Link href="/contact" className="text-accent underline font-bold hover:text-red-600 transition-colors">Contactez-nous pour un diagnostic rapide !</Link>
                  </p>
                </div>
              </div>
              {/* Bloc 3 — Intervention Cailloux-sur-Fontaines (69270) fuite après compteur */}
              <div className="mt-12 overflow-hidden rounded-2xl shadow-md border border-gray-100 bg-white">
                <Image
                  src="/images/intervention-cailloux-apres-compteur.jpg"
                  alt="Détection de canalisation et recherche de fuite après compteur à 1,16 m de profondeur à Cailloux-sur-Fontaines (69270)"
                  width={768}
                  height={1024}
                  className="w-full h-72 md:h-96 object-cover object-[50%_45%] m-0 hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 800px"
                  quality={75}
                />
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-4 font-sora">
                    📍 Recherche de Fuite après Compteur à Cailloux-sur-Fontaines (69270)
                  </h2>
                  <p className="mt-0">
                    Une <strong>facture d'eau anormalement élevée</strong> ou un compteur qui tourne alors que tous vos robinets sont fermés ? Ce sont les signes typiques d'une <Link href="/surconsommation-eau-facture-elevee" className="text-secondary font-medium hover:underline">surconsommation d'eau due à une fuite après compteur</Link>. RepereFuite.fr est intervenu sur la commune de <strong>Cailloux-sur-Fontaines (69270)</strong> pour tracer et localiser une <Link href="/recherche-fuite-canalisation-enterree" className="text-secondary font-medium hover:underline">canalisation enterrée</Link> sans effectuer de tranchée inutile.
                  </p>
                  <p className="mb-6">
                    Comme visible sur notre détecteur électromagnétique <strong>RepereFuite.fr</strong> ci-dessus (fréquence <strong>32,8&nbsp;kHz</strong>), le réseau d'alimentation a été suivi avec précision jusqu'à une profondeur de <strong>1,16&nbsp;mètre</strong>. Cette <Link href="/methodes-recherche-fuite" className="text-secondary font-medium hover:underline">détection sans destruction</Link> permet de repérer le tracé exact de la conduite avant toute ouverture ciblée et de limiter au maximum les travaux de terrassement.
                  </p>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🔍 Nos techniques pour localiser une fuite après compteur</h3>
                  <ul className="list-none pl-0 space-y-4 mb-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📡</span>
                      <div>
                        <strong>Détection électromagnétique &amp; traçage de réseau :</strong> Repérage précis du parcours et de la profondeur de la canalisation après compteur (jusqu'à 1,16&nbsp;m sur cette intervention à Cailloux-sur-Fontaines).
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">💨</span>
                      <div>
                        <strong>Gaz traceur (azote-hydrogène) :</strong> Localisation millimétrée des micro-fuites sous jardin, allée gravillonnée, enrobé ou <Link href="/fuite-sous-dalle-encastree" className="text-secondary font-medium hover:underline">sous dalle béton</Link>.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🎧</span>
                      <div>
                        <strong>Corrélation &amp; écoute acoustique :</strong> Détection du bruit généré par l'eau sous pression s'échappant du tuyau enterré entre le compteur et la maison.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📑</span>
                      <div>
                        <strong>Rapport technique complet :</strong> Remise d'un compte-rendu détaillé avec photos et plan de localisation pour votre plombier, votre <Link href="/contact" className="text-secondary font-medium hover:underline">assurance</Link> et vos démarches de dégrèvement (loi Warsmann).
                      </div>
                    </li>
                  </ul>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🏘️ Zone d'intervention autour de Cailloux-sur-Fontaines</h3>
                  <p className="mb-6">
                    Nous intervenons rapidement à <strong>Cailloux-sur-Fontaines (69270)</strong> et dans toutes les communes voisines du Nord de Lyon et du Val de Saône : <strong>Fontaines-sur-Saône</strong>, <strong>Fontaines-Saint-Martin</strong>, <strong>Rochetaillée-sur-Saône</strong>, <strong>Fleurieu-sur-Saône</strong>, <strong>Sathonay-Village</strong>, <strong>Sathonay-Camp</strong>, <strong>Rillieux-la-Pape</strong>, <strong>Couzon-au-Mont-d'Or</strong>, <strong>Neuville-sur-Saône</strong> et <strong>Montanay</strong>.
                  </p>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🛠️ Nos autres prestations de recherche de fuite</h3>
                  <p className="mb-4">
                    En complément de la recherche de fuite après compteur, notre équipe intervient pour tous vos diagnostics non destructifs :
                  </p>
                  <ul className="list-none pl-0 grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6 text-base">
                    <li>• <Link href="/recherche-fuite-habitation" className="text-secondary font-medium hover:underline">Recherche de fuite habitation</Link></li>
                    <li>• <Link href="/fuite-sous-dalle-encastree" className="text-secondary font-medium hover:underline">Fuite sous dalle ou encastrée</Link></li>
                    <li>• <Link href="/recherche-fuite-chauffage" className="text-secondary font-medium hover:underline">Recherche de fuite chauffage</Link></li>
                    <li>• <Link href="/diagnostic-humidite" className="text-secondary font-medium hover:underline">Diagnostic humidité &amp; infiltrations</Link></li>
                    <li>• <Link href="/degat-des-eaux-appartement" className="text-secondary font-medium hover:underline">Dégât des eaux en appartement</Link></li>
                    <li>• <Link href="/diagnostic-infiltration-toiture" className="text-secondary font-medium hover:underline">Infiltration toiture &amp; terrasse</Link></li>
                    <li>• <Link href="/recherche-fuite-piscine" className="text-secondary font-medium hover:underline">Recherche de fuite piscine</Link></li>
                    <li>• <Link href="/methodes-recherche-fuite" className="text-secondary font-medium hover:underline">Toutes nos méthodes sans casse</Link></li>
                  </ul>

                  <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 mb-6 text-gray-800 font-medium">
                    💧 Compteur qui tourne en continu ou surconsommation d'eau à Cailloux-sur-Fontaines ? Ne creusez pas au hasard dans votre terrain : faites localiser précisément la canalisation et la fuite sans destruction.
                  </div>

                  <p className="font-semibold text-gray-800 mb-0 flex items-center gap-2">
                    📞 <Link href="/contact" className="text-accent underline font-bold hover:text-red-600 transition-colors">Contactez RepereFuite au 07.85.43.24.08 pour une intervention rapide</Link>
                  </p>
                </div>
              </div>

              {/* Bloc 4 — Intervention Curis-au-Mont-d'Or (69250) fuite enterrée après compteur */}
              <div className="mt-12 overflow-hidden rounded-2xl shadow-md border border-gray-100 bg-white">
                <Image
                  src="/images/intervention-curis-au-mont-dor-fuite-enterree.jpg"
                  alt="Regard technique et vannes de distribution lors d'une recherche de fuite enterrée après compteur à Curis-au-Mont-d'Or (69250)"
                  width={600}
                  height={800}
                  className="w-full h-72 md:h-96 object-cover object-center m-0 hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 800px"
                  quality={70}
                />
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-4 font-sora">
                    📍 Recherche de Fuite Enterrée après Compteur à Curis-au-Mont-d&apos;Or (69250)
                  </h2>
                  <p className="mt-0">
                    Une <Link href="/surconsommation-eau-facture-elevee" className="text-secondary font-medium hover:underline">surconsommation d&apos;eau sur votre facture</Link>, une baisse de pression ou un réseau privé suspecté de fuir ? RepereFuite.fr est intervenu à <strong>Curis-au-Mont-d&apos;Or (69250)</strong> pour réaliser une <Link href="/recherche-fuite-canalisation-enterree" className="text-secondary font-medium hover:underline">recherche de fuite enterrée après compteur</Link> sur un réseau d&apos;alimentation comportant plusieurs départs.
                  </p>
                  <p className="mb-6">
                    Comme illustré sur la photo du <strong>regard technique</strong> ci-dessus, notre intervention a débuté par l&apos;<strong>isolement individuel des circuits</strong> à l&apos;aide des vannes d&apos;arrêt et la mise sous test de chaque canalisation enterrée (alimentation principale, arrosage, annexes). Cette approche méthodique basée sur nos <Link href="/methodes-recherche-fuite" className="text-secondary font-medium hover:underline">techniques sans destruction</Link> permet de cibler uniquement la branche défectueuse avant toute ouverture de tranchée.
                  </p>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🔍 Nos méthodes de détection dans les Monts d&apos;Or</h3>
                  <ul className="list-none pl-0 space-y-4 my-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🔧</span>
                      <div>
                        <strong>Isolement des branches &amp; mise en pression :</strong> Fermeture successive des vannes du regard après compteur pour identifier exactement le tronçon enterré qui fuit.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📡</span>
                      <div>
                        <strong>Traçage électromagnétique des réseaux :</strong> Repérage du parcours et de la profondeur des canalisations enterrées sur la propriété.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">💨</span>
                      <div>
                        <strong>Gaz traceur (azote-hydrogène) :</strong> Injection dans le tuyau isolé pour localiser au centimètre près la rupture sous jardin, allée gravillonnée, enrobé ou <Link href="/fuite-sous-dalle-encastree" className="text-secondary font-medium hover:underline">dalle béton</Link>.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🎧</span>
                      <div>
                        <strong>Écoute électro-acoustique :</strong> Confirmation sonore de la fuite sous pression avant le marquage au sol de la zone à réparer.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📑</span>
                      <div>
                        <strong>Rapport d&apos;expertise &amp; loi Warsmann :</strong> Remise d&apos;un rapport complet avec photos pour votre plombier, votre <Link href="/contact" className="text-secondary font-medium hover:underline">assurance habitation</Link> et votre demande de dégrèvement de facture d&apos;eau.
                      </div>
                    </li>
                  </ul>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🏘️ Zone d&apos;intervention à Curis-au-Mont-d&apos;Or et communes voisines</h3>
                  <p className="mb-6">
                    Nous intervenons rapidement à <strong>Curis-au-Mont-d&apos;Or (69250)</strong> et dans tout le secteur des Monts d&apos;Or et du Val de Saône : <strong>Albigny-sur-Saône</strong>, <strong>Saint-Germain-au-Mont-d&apos;Or</strong>, <strong>Poleymieux-au-Mont-d&apos;Or</strong>, <strong>Couzon-au-Mont-d&apos;Or</strong>, <strong>Saint-Romain-au-Mont-d&apos;Or</strong>, <strong>Neuville-sur-Saône</strong>, <strong>Fleurieu-sur-Saône</strong>, <strong>Fontaines-sur-Saône</strong>, <strong>Saint-Didier-au-Mont-d&apos;Or</strong>, <strong>Limonest</strong> et <strong>Chasselay</strong>.
                  </p>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🛠️ Toutes nos prestations de recherche de fuite</h3>
                  <p className="mb-4">
                    RepereFuite.fr assure l&apos;ensemble des diagnostics de fuite d&apos;eau sans casse dans tout le Nord de Lyon :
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
                    💧 Fuite enterrée après compteur à Curis-au-Mont-d&apos;Or ? Ne creusez pas au hasard dans votre propriété : faites isoler et localiser le point de fuite exact sans destruction.
                  </div>

                  <p className="font-semibold text-gray-800 mb-0 flex items-center gap-2">
                    📞 <Link href="/contact" className="text-accent underline font-bold hover:text-red-600 transition-colors">Appelez RepereFuite au 07.85.43.24.08 pour une intervention dans les Monts d&apos;Or !</Link>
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
