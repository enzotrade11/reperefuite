import type { Metadata } from 'next'
import AssurancesCarousel from '@/components/sections/AssurancesCarousel'
import {
  PhoneCall,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Zap,
  Star,
  FlaskConical,
  Headphones,
  Thermometer,
  FileText,
  Flame,
} from 'lucide-react'
import FAQ from '@/components/sections/FAQ'
import CTABanner from '@/components/sections/CTABanner'
import JsonLd from '@/components/seo/JsonLd'
import BreadcrumbJsonLd from '@/components/seo/BreadcrumbJsonLd'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { siteConfig } from '@/data/siteConfig'

export const metadata: Metadata = {
  title: 'Recherche de Fuite Chauffage Lyon (69, 01, 38) | Sans Casse & Rapport Assurance',
  description:
    'Baisse de pression chaudière ou fuite sur votre circuit de chauffage ? RepèreFuite localise la fuite sans casse dans un rayon de 50 km autour de Lyon (Rhône, Ain, Isère). Rapport détaillé pour les assurances.',
  alternates: {
    canonical: 'https://reperefuite.fr/recherche-fuite-chauffage',
  },
  keywords: [
    'recherche de fuite chauffage lyon',
    'fuite circuit chauffage',
    'baisse pression chaudière fuite',
    'détection fuite radiateur encastré',
    'rapport fuite chauffage assurance',
    'recherche fuite ain rhone isere',
  ],
}

const faqItems = [
  {
    question: 'Comment savoir si j’ai une fuite sur mon circuit de chauffage ?',
    answer:
      'Les signes les plus fréquents sont une baisse de pression régulière sur la chaudière ou la pompe à chaleur, la nécessité de remettre de l’eau souvent, des taches d’humidité près des radiateurs ou sur un mur, ou encore des bruits d’air persistants malgré la purge.',
  },
  {
    question: 'Fournissez-vous un rapport pour mon assurance ?',
    answer:
      'Oui. À la suite de chaque intervention, nous rédigeons un rapport technique complet au format PDF avec photos, description des méthodes utilisées et localisation précise de la fuite. Ce document est reconnu par les assurances pour la prise en charge du sinistre et permet à votre chauffagiste de réparer directement au bon endroit.',
  },
  {
    question: 'Trouvez-vous la fuite sans casser mes murs ni mon sol ?',
    answer:
      'Oui. Nous utilisons des techniques de détection non destructives (caméra thermique infrarouge, gaz traceur, écoute électro-acoustique) pour localiser précisément la fuite sur vos canalisations de chauffage apparentes, encastrées ou sous dalle, sans démolition inutile.',
  },
  {
    question: 'Où intervenez-vous autour de Lyon ?',
    answer:
      'Nous intervenons dans un rayon de 50 km autour de Lyon, couvrant le Rhône (69), l’Ain (01) et l’Isère (38) : Lyon, Villeurbanne, Bron, Meyzieu, Décines, Saint-Priest, Miribel, Beynost, Ambérieu-en-Bugey, Bourgoin-Jallieu, L’Isle-d’Abeau et les communes voisines.',
  },
  {
    question: 'Quel est votre délai d’intervention ?',
    answer:
      'Face à une perte de pression ou un dégât des eaux sur votre installation de chauffage, nous faisons le maximum pour intervenir rapidement, généralement sous 48 à 72 heures.',
  },
]

export default function RechercheFuiteChauffagePage() {
  return (
    <>
      <JsonLd faqItems={faqItems} />
      <BreadcrumbJsonLd
        items={[
          {
            label: 'Recherche de fuite chauffage',
            href: '/recherche-fuite-chauffage',
          },
        ]}
      />

      {/* Hero léger orienté conversion */}
      <div className="bg-primary pb-12 pt-16 md:pt-24 border-b-8 border-secondary">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <Badge
            variant="outline"
            className="text-white border-white/30 mb-6 bg-white/10 backdrop-blur-sm px-4 py-1.5 text-sm uppercase tracking-wider font-semibold"
          >
            <Flame className="w-4 h-4 mr-2 text-secondary inline" />
            Urgence Baisse de Pression Chauffage
          </Badge>
          <h1 className="font-sora text-4xl sm:text-5xl font-black mb-6 leading-tight text-balance">
            Recherche de fuite chauffage à <span className="text-secondary">Lyon</span> (Rhône, Ain, Isère)
          </h1>
          <p className="text-lg md:text-2xl text-blue-100 font-medium max-w-3xl mx-auto mb-10 leading-relaxed text-balance">
            Localisation précise sur vos circuits de chauffage et canalisations encastrées <strong>sans rien casser</strong>.{' '}
            <strong>Rapport d’intervention détaillé pour les assurances</strong> inclus.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
            <Button
              href={siteConfig.phoneTel}
              variant="accent"
              size="lg"
              className="w-full sm:w-auto text-xl px-8 py-5 shadow-xl shadow-secondary/20 hover:-translate-y-1 transition-transform"
            >
              <PhoneCall className="w-6 h-6 mr-2 animate-pulse" />
              Appeler le {siteConfig.phoneDisplay}
            </Button>
            <Button
              href="/contact"
              variant="white"
              size="lg"
              className="w-full sm:w-auto"
            >
              Demander un devis gratuit
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto border-t border-white/10 pt-10">
            <div className="flex flex-col items-center">
              <div className="flex gap-1 text-secondary mb-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="text-sm font-semibold uppercase tracking-wider">Avis 5/5 Google</span>
            </div>
            <div className="flex flex-col items-center">
              <Zap className="w-6 h-6 text-secondary mb-2" />
              <span className="text-sm font-semibold uppercase tracking-wider">Intervention Rapide</span>
            </div>
            <div className="flex flex-col items-center">
              <CheckCircle2 className="w-6 h-6 text-secondary mb-2" />
              <span className="text-sm font-semibold uppercase tracking-wider">Zéro Casse</span>
            </div>
            <div className="flex flex-col items-center">
              <MapPin className="w-6 h-6 text-secondary mb-2" />
              <span className="text-sm font-semibold uppercase tracking-wider">50 km autour de Lyon</span>
            </div>
          </div>
        </div>
      </div>

      <AssurancesCarousel />

      <div className="bg-light/50">
        <article className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-16">
          {/* Problème & Solution */}
          <section className="bg-white rounded-[2.5rem] p-8 md:p-12 shadow-sm border border-gray-100">
            <h2 className="font-sora text-3xl md:text-4xl font-bold text-gray-900 mb-4 text-balance">
              Votre chaudière perd de la pression régulièrement ?
            </h2>
            <p className="text-lg text-gray-600 mb-8 max-w-2xl leading-relaxed">
              Une fuite sur un circuit de chauffage (réseau de radiateurs, tuyauterie de chaudière ou de pompe à chaleur, canalisation encastrée) entraîne surconsommation d’eau, usure prématurée et dégâts des eaux. Inutile de casser à l’aveugle pour la trouver.
            </p>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <h3 className="font-bold text-red-700 flex items-center gap-3 text-lg">
                  <div className="w-8 h-8 rounded-full bg-red-100 text-red-600 flex items-center justify-center font-bold text-xl">
                    ✕
                  </div>
                  L’ancienne méthode
                </h3>
                <ul className="text-sm text-gray-600 space-y-3 pl-3 border-l-2 border-red-100">
                  <li>Ouvrir les murs ou les sols au hasard</li>
                  <li>Dégrader inutilement votre habitation</li>
                  <li>Risquer de couper le chauffage plusieurs jours</li>
                  <li className="font-semibold">Des frais de remise en état très élevés</li>
                </ul>
              </div>
              <div className="space-y-4 bg-primary/5 p-6 rounded-2xl border border-primary/20">
                <h3 className="font-bold text-primary flex items-center gap-3 text-lg">
                  <div className="w-8 h-8 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-xl">
                    ✓
                  </div>
                  Méthode RepèreFuite
                </h3>
                <ul className="text-sm text-gray-800 space-y-3 font-medium">
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    Diagnostic ciblé au centimètre près
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    Aucune démolition préalable
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    Marquage précis pour votre chauffagiste
                  </li>
                  <li className="flex gap-3">
                    <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
                    Rapport complet pour votre assurance
                  </li>
                </ul>
              </div>
            </div>
          </section>

          {/* Méthodes de détection */}
          <section>
            <div className="text-center mb-10">
              <span className="text-secondary font-semibold tracking-wider text-sm uppercase mb-2 block">
                Technologie Non Destructive
              </span>
              <h2 className="font-sora text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                Nos méthodes de détection
              </h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Nous combinons des outils complémentaires adaptés à votre réseau de chauffage pour localiser la fuite avec fiabilité.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Thermographie',
                  subtitle: 'Caméra infrarouge',
                  desc: 'Visualise les écarts de température à travers les murs, cloisons et dalles pour suivre le trajet du réseau chaud et repérer la fuite.',
                  color: 'bg-amber-50 border-amber-100',
                  icon: Thermometer,
                },
                {
                  title: 'Gaz Traceur',
                  subtitle: 'Canalisations encastrées',
                  desc: 'Injection d’un gaz inoffensif (azote/hydrogène) dans le circuit mis sous pression. Le capteur détecte sa sortie exactement à l’aplomb de la fuite.',
                  color: 'bg-blue-50 border-blue-100',
                  icon: FlaskConical,
                },
                {
                  title: 'Acoustique',
                  subtitle: 'Écoute des réseaux',
                  desc: 'Capteurs haute sensibilité permettant d’entendre le bruit caractéristique d’une micro-fuite sous pression derrière un mur ou sous une chape.',
                  color: 'bg-teal-50 border-teal-100',
                  icon: Headphones,
                },
              ].map((tech) => (
                <div
                  key={tech.title}
                  className={`p-8 rounded-3xl border text-center transition-transform hover:-translate-y-1 duration-300 ${tech.color}`}
                >
                  <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center mx-auto mb-5 shadow-sm">
                    <tech.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-sora font-bold text-gray-900 text-xl mb-1">
                    {tech.title}
                  </h3>
                  <span className="text-xs text-secondary font-bold tracking-wider uppercase mb-3 block">
                    {tech.subtitle}
                  </span>
                  <p className="text-sm text-gray-700 leading-relaxed">{tech.desc}</p>
                </div>
              ))}
            </div>
          </section>

          {/* Rapport Assurance */}
          <section className="bg-white shadow-xl shadow-primary/5 border border-primary/10 rounded-3xl p-8 md:p-10 relative overflow-hidden">
            <div className="absolute top-0 left-0 w-2 h-full bg-secondary" />
            <div className="flex flex-col md:flex-row gap-8 items-start">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                <FileText className="w-8 h-8 text-primary" />
              </div>
              <div>
                <h2 className="text-2xl md:text-3xl font-sora font-bold text-primary mb-3">
                  Rapport d’intervention complet pour les assurances
                </h2>
                <p className="text-gray-700 leading-relaxed mb-5">
                  Après chaque recherche de fuite chauffage, nous vous remettons un <strong>rapport technique détaillé</strong> conçu pour faciliter la prise en charge de votre dossier par votre assurance habitation (MRH / garantie Dégâts des eaux) et guider l’intervention de votre chauffagiste.
                </p>
                <ul className="grid sm:grid-cols-2 gap-3 mb-8 text-sm text-gray-800 font-medium">
                  <li className="flex gap-2.5 items-start">
                    <ShieldCheck className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    Origine et localisation précise de la fuite
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <ShieldCheck className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    Photos et clichés thermiques commentés
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <ShieldCheck className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    Détail des méthodes non destructives employées
                  </li>
                  <li className="flex gap-2.5 items-start">
                    <ShieldCheck className="w-5 h-5 text-green-600 shrink-0 mt-0.5" />
                    Document PDF prêt à transmettre à l’assureur
                  </li>
                </ul>
                <Button href={siteConfig.phoneTel} variant="accent" size="lg">
                  <PhoneCall className="w-5 h-5 mr-2" />
                  Planifier une intervention au {siteConfig.phoneDisplay}
                </Button>
              </div>
            </div>
          </section>

          {/* Zone d'intervention */}
          <section className="bg-white rounded-3xl p-8 md:p-10 border border-gray-100 shadow-sm">
            <h2 className="font-sora text-2xl md:text-3xl font-bold text-gray-900 mb-3 flex items-center gap-3">
              <MapPin className="w-7 h-7 text-secondary shrink-0" />
              Zone d’intervention : 50 km autour de Lyon
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Nous intervenons rapidement dans le <strong>Rhône (69)</strong>, l’<strong>Ain (01)</strong> et l’<strong>Isère (38)</strong> pour toute recherche de fuite sur votre circuit de chauffage.
            </p>
            <div className="flex flex-wrap gap-2">
              {[
                ...siteConfig.communes.rhone,
                ...siteConfig.communes.ain,
                ...siteConfig.communes.isere,
              ].map((city) => (
                <span
                  key={city}
                  className="px-3 py-1 bg-light rounded-full text-sm text-gray-700 border border-gray-200"
                >
                  {city}
                </span>
              ))}
            </div>
          </section>

          <FAQ
            title="Questions fréquentes sur la recherche de fuite chauffage"
            items={faqItems}
          />
        </article>
      </div>

      <CTABanner />
    </>
  )
}
