"use client";

import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import ContactSplitForm from '@/components/sections/contact/ContactSplitForm';
import FooterBase from '@/components/sections/footer/FooterBase';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";

export default function ContactPage() {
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
            text: "Demander un devis",            href: "/contact"
          }}
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactSplitForm
          title="Contactez FOLLIN BTP 91"
          description="Nous sommes à votre disposition pour discuter de votre projet d'aménagement extérieur. Envoyez-nous vos coordonnées et nous vous recontacterons rapidement pour établir un devis gratuit et sans engagement."
          inputs={[
            { name: "name", type: "text", placeholder: "Votre nom *", required: true },
            { name: "email", type: "email", placeholder: "Votre email *", required: true },
            { name: "phone", type: "tel", placeholder: "Votre téléphone" },
            { name: "address", type: "text", placeholder: "Adresse du projet" }
          ]}
          textarea={{
            name: "message",            placeholder: "Décrivez votre projet en détail... *",            rows: 6,
            required: true
          }}
          useInvertedBackground={false}
          imageSrc="http://img.b2bpic.net/free-photo/view-modern-construction-site_23-2151317234.jpg?_wi=2"
          imageAlt="Équipe FOLLIN BTP au travail"
          mediaAnimation="slide-up"
          mediaPosition="right"
          buttonText="Envoyer ma demande"
          onSubmit={(data) => {
            console.log('Form data:', data);
            // Handle form submission here
          }}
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
