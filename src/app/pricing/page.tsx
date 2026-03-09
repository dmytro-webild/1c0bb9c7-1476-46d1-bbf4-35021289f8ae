"use client";

import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import PricingCardNine from '@/components/sections/pricing/PricingCardNine';
import FooterBase from '@/components/sections/footer/FooterBase';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";

export default function PricingPage() {
  return (
    <ThemeProvider
      defaultButtonVariant="bounce-effect"
      defaultTextAnimation="reveal-blur"
      borderRadius="rounded"
      contentWidth="mediumLarge"
      sizing="mediumLarge"
      background="blurBottom"
      cardStyle="subtle-shadow"
      primaryButtonStyle="gradient"
      secondaryButtonStyle="radial-glow"
      headingFontWeight="normal"
    >
      <div id="nav" data-section="nav">
        <NavbarLayoutFloatingOverlay
          brandName="FOLLIN BTP 91"
          navItems={[
            { name: "Accueil", id: "/" },
            { name: "Prestations", id: "/#services" },
            { name: "Réalisations", id: "/#projects" },
            { name: "Avis clients", id: "/#testimonials" },
            { name: "À propos", id: "/#about" },
            { name: "Tarifs", id: "/pricing" },
            { name: "Contact", id: "/contact" }
          ]}
          button={{
            text: "Demander un devis",            href: "#contact"
          }}
        />
      </div>

      <div id="pricing" data-section="pricing">
        <PricingCardNine
          title="Nos tarifs et formules"
          description="Découvrez nos différentes offres adaptées à vos besoins d'aménagement extérieur."
          tag="Tarification"
          plans={[
            {
              id: "basic",              title: "Béton Désactivé",              price: "Sur devis",              period: "/m²",              imageSrc: "http://img.b2bpic.net/free-photo/contrasting-outdoor-textures_23-2149702187.jpg",              imageAlt: "Béton désactivé",              button: { text: "Demander un devis", href: "#contact" },
              features: [
                "Terrassement et préparation du sol",                "Pose de béton désactivé premium",                "Finitions et nettoyage",                "Garantie décennale incluse"
              ]
            },
            {
              id: "standard",              title: "Enrobé à Chaud",              price: "Sur devis",              period: "/m²",              imageSrc: "http://img.b2bpic.net/free-photo/night-park-with-people-sitting-chairs_140725-11122.jpg",              imageAlt: "Enrobé à chaud",              button: { text: "Demander un devis", href: "#contact" },
              features: [
                "Terrassement et stabilisation",                "Application enrobé à chaud",                "Finitions professionnel",                "Garantie décennale incluse"
              ]
            },
            {
              id: "premium",              title: "Projet Complet",              price: "Sur devis",              period: "/projet",              imageSrc: "http://img.b2bpic.net/free-photo/full-shot-friends-hanging-out-together-suburbs_23-2149085438.jpg?_wi=2",              imageAlt: "Aménagement complet",              button: { text: "Demander un devis", href: "#contact" },
              features: [
                "Étude personnalisée du projet",                "Terrassement complet",                "Aménagements multiples possibles",                "Suivi de chantier professionnel",                "Garantie décennale incluse"
              ]
            }
          ]}
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          buttons={[{ text: "Contactez-nous pour en savoir plus", href: "/contact" }]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterBase
          logoText="FOLLIN BTP 91"
          copyrightText="© 2025 FOLLIN BTP 91 | Tous droits réservés"
          columns={[
            {
              title: "Services",              items: [
                { label: "Béton désactivé", href: "/#services" },
                { label: "Enrobé à chaud", href: "/#services" },
                { label: "Terrassement", href: "/#services" },
                { label: "Aménagement extérieur", href: "/#services" }
              ]
            },
            {
              title: "Entreprise",              items: [
                { label: "À propos", href: "/#about" },
                { label: "Nos réalisations", href: "/#projects" },
                { label: "Avis clients", href: "/#testimonials" },
                { label: "Tarifs", href: "/pricing" }
              ]
            },
            {
              title: "Contact",              items: [
                { label: "Villejust, Essonne", href: "#" },
                { label: "Devis gratuit", href: "/contact" },
                { label: "Mentions légales", href: "#" },
                { label: "Politique de confidentialité", href: "#" }
              ]
            }
          ]}
          onPrivacyClick={() => console.log('Privacy clicked')}
        />
      </div>
    </ThemeProvider>
  );
}
