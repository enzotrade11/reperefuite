import { Metadata } from 'next'
import MiddleCTA from '@/components/sections/MiddleCTA'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import Image from 'next/image'

export const metadata: Metadata = {
  title: "Recherche de Fuite - Ain-Sud (01) : Beynost, Miribel, Thil | RepereFuite",
  description: "Intervention rapide pour recherche de fuite sans destruction et dégât des eaux en Ain-Sud (01) : Beynost, Miribel, Neyron, Thil (01120) et Ambérieu-en-Bugey.",
}

export default function AinSudPage() {
  return (
    <>
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/zones-intervention" className="inline-flex items-center text-primary hover:text-primary/80 font-medium mb-8 transition-colors">
            <ArrowLeft className="w-5 h-5 mr-2" /> Retour aux zones d'intervention
          </Link>
          
          <div className="max-w-3xl mb-16">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Intervention en Ain-Sud (01)
            </h1>
            <div className="prose prose-lg text-gray-600">
              <p>
                RepereFuite intervient rapidement dans le sud de l'Ain, notamment vers Miribel, Beynost, Neyron, Thil et Ambérieu-en-Bugey, pour la recherche de vos fuites d'eau et diagnostics après dégât des eaux. Que ce soit sur une canalisation enterrée, un plafond humide ou en intérieur, nous utilisons des techniques d'inspection non destructives de pointe.
              </p>
              
              <div className="mt-12 overflow-hidden rounded-2xl shadow-md border border-gray-100 bg-white">
                <Image
                  src="/images/intervention-beynost-piscine.jpg"
                  alt="Expert en Recherche de Fuite de Piscine à Beynost (01700)"
                  width={800}
                  height={600}
                  className="w-full h-64 md:h-80 object-cover m-0 hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 800px"
                  quality={80}
                />
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-4 font-sora">
                    🏊 Expert en Recherche de Fuite de Piscine à Beynost (01700)
                  </h2>
                  <p className="mt-0">
                    Votre bassin perd du niveau ? Vous suspectez une fissure ou un problème d'étanchéité ? RepereFuite.fr est le spécialiste de la <Link href="/methodes-recherche-fuite" className="text-secondary font-medium hover:underline">détection sans casse</Link> sur la Côtière. Nous réalisons chaque recherche de <Link href="/recherche-fuite-canalisation-enterree" className="text-secondary font-medium hover:underline">canalisation enterrée</Link> liée aux circuits hydrauliques de votre <Link href="/recherche-fuite-piscine" className="text-secondary font-medium hover:underline">piscine</Link> (refoulement, prise balai, skimmers) avec une précision absolue.
                  </p>
                  <p className="mb-6">
                    Nous intervenons en urgence à Beynost, mais aussi dans les villes de Saint-Maurice-de-Beynost, Miribel, La Boisse et Neyron pour sauver votre saison de baignade.
                  </p>
                  
                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🏗️ Diagnostic technique et recherche de canalisation enterrée dans le 01</h3>
                  <p className="mb-4">
                    Localiser une <Link href="/recherche-fuite-piscine" className="text-secondary font-medium hover:underline">fuite sous une plage de piscine</Link> ou un dallage sans rien détruire est un défi que nous relevons grâce à notre équipement de pointe. À Beynost, nous passons votre installation au crible :
                  </p>
                  
                  <ul className="list-none pl-0 space-y-4 mb-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">💨</span> 
                      <div>
                        <strong>Gaz Traceur (Azote-Hydrogène) :</strong> La solution n°1 pour la recherche de canalisation enterrée sous les terrasses ou les jardins entourant le bassin.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🎧</span> 
                      <div>
                        <strong>Écoute Acoustique (Ultra-sons) :</strong> Pour cibler précisément le bruit de la fuite sur les conduits de filtration.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🧪</span> 
                      <div>
                        <strong>Test de mise sous pression :</strong> Vérification individuelle de chaque réseau pour isoler le tronçon défectueux.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📹</span> 
                      <div>
                        <strong>Inspection Vidéo HD :</strong> Exploration interne des tuyaux pour détecter un déboîtement ou un écrasement de gaine.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🔬</span> 
                      <div>
                        <strong>Contrôle du Liner et des joints :</strong> Détection par colorants traceurs des micro-fissures sur les skimmers, projecteurs et buses.
                      </div>
                    </li>
                  </ul>
                  
                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🏆 Pourquoi choisir RepereFuite.fr pour votre piscine à Beynost ?</h3>
                  <ul className="list-none pl-0 space-y-4 mb-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🛠️</span> 
                      <div>
                        <strong>Zéro Casse Inutile :</strong> Grâce à notre expertise en recherche de canalisation enterrée, nous évitons de détruire vos margelles ou votre plage de piscine au hasard.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📑</span> 
                      <div>
                        <strong>Rapport d'Expertise Assurance :</strong> Nous fournissons un rapport technique complet indispensable pour le remboursement des frais de recherche par votre <Link href="/contact" className="text-secondary font-medium hover:underline">assurance</Link>.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📍</span> 
                      <div>
                        <strong>Savoir-faire Local :</strong> Une connaissance parfaite des terrains de la Côtière pour une intervention rapide à Beynost et dans tout le 01.
                      </div>
                    </li>
                  </ul>

                  <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 mb-6 text-gray-800 font-medium">
                    🔥 Ne laissez pas votre budget "s'évaporer" ! Une fuite de piscine peut doubler votre facture d'eau et fragiliser le sol autour du bassin. Confiez votre diagnostic à un expert certifié.
                  </div>
                  
                  <p className="font-semibold text-gray-800 mb-0 flex items-center gap-2">
                    📞 <Link href="/contact" className="text-accent underline font-bold hover:text-red-600 transition-colors">Contactez votre expert piscine au 07.85.43.24.08</Link>
                  </p>
                </div>
              </div>

              {/* Bloc 2 — Intervention Thil (01120) dégât des eaux & humidité */}
              <div className="mt-16 overflow-hidden rounded-2xl shadow-md border border-gray-100 bg-white">
                <Image
                  src="/images/intervention-thil-degat-des-eaux.jpg"
                  alt="Fuite détectée derrière la cloison en carrelage et mesure d'humidité 64,5% avec salpêtre au plafond à Thil (01120)"
                  width={768}
                  height={1024}
                  className="w-full h-72 md:h-96 object-cover object-[50%_35%] m-0 hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 800px"
                  quality={75}
                />
                <div className="p-6 sm:p-8">
                  <h2 className="text-2xl font-bold text-gray-900 mt-0 mb-4 font-sora">
                    💧 Recherche de Fuite et Dégât des Eaux à Thil (01120)
                  </h2>
                  <p className="mt-0">
                    Traces de <strong>salpêtre</strong>, auréoles jaunâtres, peinture cloquée ou odeur d'humidité persistante au plafond ? Ces désordres révèlent souvent une infiltration ou une fuite dissimulée. Suite à un <Link href="/degat-des-eaux-appartement" className="text-secondary font-medium hover:underline">dégât des eaux à Thil (01120)</Link>, notre équipe <strong>RepereFuite</strong> est intervenue pour effectuer une <Link href="/recherche-fuite-habitation" className="text-secondary font-medium hover:underline">recherche de fuite non destructive</Link> et mesurer précisément le taux de saturation des matériaux.
                  </p>
                  <p className="mb-6">
                    Comme le montre le relevé à l'<strong>humidimètre capacitif</strong> ci-dessus, la mesure effectuée à la jonction du mur et du plafond atteint <strong>64,5&nbsp;% d'humidité</strong>, confirmant une imprégnation active avec apparition d'<strong>efflorescences (salpêtre)</strong>. Nos investigations ont permis de confirmer une <strong>fuite détectée derrière la cloison en carrelage</strong>. Ce <Link href="/diagnostic-humidite" className="text-secondary font-medium hover:underline">diagnostic humidité précis</Link> évite de casser le revêtement au hasard et cible l'origine exacte du sinistre avant toute réparation.
                  </p>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">🔍 Nos méthodes de détection après dégât des eaux à Thil</h3>
                  <p className="mb-4">
                    Pour localiser la source d'un dégât des eaux sans démolir vos cloisons ni vos faïences, nous déployons nos <Link href="/methodes-recherche-fuite" className="text-secondary font-medium hover:underline">méthodes de recherche de fuite sans casse</Link> :
                  </p>
                  <ul className="list-none pl-0 space-y-4 mb-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📊</span>
                      <div>
                        <strong>Mesure d'humidité (humidimètre à boule) :</strong> Cartographie précise du taux d'humidité dans les plafonds, cloisons et carrelages sans percer ni abîmer les revêtements (ici 64,5&nbsp;% relevés sur la zone sinistrée).
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🌡️</span>
                      <div>
                        <strong>Caméra thermique infrarouge :</strong> Visualisation immédiate du cheminement de l'eau et des ponts humides dissimulés derrière le placo ou le doublage.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📹</span>
                      <div>
                        <strong>Inspection vidéo &amp; endoscopie :</strong> Contrôle des évacuations et zones difficiles d'accès pour repérer un joint défectueux, une fissure ou un raccord déboîté.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">💨</span>
                      <div>
                        <strong>Gaz traceur &amp; test de mise en pression :</strong> Vérification des <Link href="/recherche-fuite-canalisation-enterree" className="text-secondary font-medium hover:underline">canalisations encastrées</Link> d'eau chaude, d'eau froide ou de chauffage lorsque la fuite reste invisible.
                      </div>
                    </li>
                  </ul>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">⚠️ Pourquoi ne pas laisser le salpêtre et l'humidité s'installer ?</h3>
                  <ul className="list-none pl-0 space-y-4 mb-6">
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🧱</span>
                      <div>
                        <strong>Dégradation des supports :</strong> L'humidité prolongée fragilise les plafonds en plâtre, les joints de faïence et favorise l'apparition de salpêtre et d'efflorescences.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">🦠</span>
                      <div>
                        <strong>Risques sanitaires et moisissures :</strong> Un taux d'humidité supérieur à 60&nbsp;% crée un terrain favorable au développement des champignons et détériore la qualité de l'air intérieur.
                      </div>
                    </li>
                    <li className="flex items-start">
                      <span className="mr-3 text-xl leading-tight">📑</span>
                      <div>
                        <strong>Prise en charge assurance facilitée :</strong> À l'issue de l'intervention à Thil, nous remettons un <strong>rapport de recherche de fuite complet avec photos annotées et relevés chiffrés</strong>, indispensable pour votre déclaration de sinistre auprès de votre <Link href="/contact" className="text-secondary font-medium hover:underline">assurance habitation</Link>.
                      </div>
                    </li>
                  </ul>

                  <h3 className="font-bold text-lg text-gray-900 mt-6 mb-4">📍 Intervention rapide à Thil et dans tout l'Ain-Sud (01)</h3>
                  <p className="mb-6">
                    En plus de <strong>Thil (01120)</strong>, nos techniciens se déplacent rapidement sur l'ensemble de la Côtière et du sud de l'Ain : <strong>Miribel</strong>, <strong>Beynost</strong>, <strong>Saint-Maurice-de-Beynost</strong>, <strong>Neyron</strong>, <strong>La Boisse</strong>, <strong>Niévroz</strong>, <strong>Balan</strong> et <strong>Montluel</strong> pour tout <Link href="/diagnostic-humidite" className="text-secondary font-medium hover:underline">diagnostic d'infiltration</Link> ou recherche de fuite après dégât des eaux.
                  </p>

                  <div className="bg-primary/5 border border-primary/10 rounded-xl p-5 mb-6 text-gray-800 font-medium">
                    🔥 Dégât des eaux ou salpêtre au plafond à Thil (01120) ? Ne cassez pas vos murs au hasard : faites localiser la fuite avec précision et obtenez un rapport agréé pour votre assurance.
                  </div>

                  <p className="font-semibold text-gray-800 mb-0 flex items-center gap-2">
                    📞 <Link href="/contact" className="text-accent underline font-bold hover:text-red-600 transition-colors">Demandez une intervention rapide à Thil au 07.85.43.24.08</Link>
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
