"use client";

import NavbarLayoutFloatingOverlay from '@/components/navbar/NavbarLayoutFloatingOverlay/NavbarLayoutFloatingOverlay';
import HeroCentered from '@/components/sections/hero/HeroCentered';
import TextSplitAbout from '@/components/sections/about/TextSplitAbout';
import FeatureCardTwentyOne from '@/components/sections/feature/FeatureCardTwentyOne';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardFive from '@/components/sections/testimonial/TestimonialCardFive';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import ContactFaq from '@/components/sections/contact/ContactFaq';
import FooterMedia from '@/components/sections/footer/FooterMedia';
import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import { MapPin, Map, Navigation, Users, Phone } from "lucide-react";

export default function LandingPage() {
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
            { name: "Accueil", id: "hero" },
            { name: "Prestations", id: "services" },
            { name: "Réalisations", id: "projects" },
            { name: "Avis clients", id: "testimonials" },
            { name: "À propos", id: "about" },
            { name: "Tarifs", id: "/pricing" },
            { name: "Contact", id: "/contact" }
          ]}
          button={{
            text: "Demander un devis",            href: "#contact"
          }}
        />
      </div>

      <div id="hero" data-section="hero">
        <HeroCentered
          title="Experts du béton désactivé et des aménagements extérieurs en Île-de-France"
          description="Terrasses, allées, enrobé et terrassement réalisés avec précision et durabilité par une entreprise reconnue pour son sérieux et son expertise."
          background={{ variant: "downward-rays-static" }}
          avatars={[
            { src: "http://img.b2bpic.net/free-photo/young-businesswoman-working-computer-outside-cafe_1303-18776.jpg", alt: "Client satisfait 1" },
            { src: "http://img.b2bpic.net/free-photo/bearded-man_1303-5185.jpg", alt: "Client satisfait 2" },
            { src: "http://img.b2bpic.net/free-photo/cheerful-businesswomen-relaxing-cafe_53876-30774.jpg", alt: "Client satisfait 3" }
          ]}
          avatarText="⭐ 4.9/5 sur Google • +50 clients satisfaits"
          buttons={[
            { text: "Demander un devis", href: "#contact" },
            { text: "Voir nos réalisations", href: "#projects" }
          ]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="about" data-section="about">
        <TextSplitAbout
          title="Un savoir-faire reconnu dans toute l'Essonne"
          description={[
            "Installée à Villejust, l'entreprise FOLLIN accompagne les particuliers dans leurs projets d'aménagement extérieur depuis plusieurs années avec un engagement total envers la qualité et le professionnalisme.",            "Spécialisés dans le béton désactivé, l'enrobé, le terrassement et les aménagements extérieurs, nous réalisons des ouvrages durables, esthétiques et parfaitement adaptés à votre habitation.",            "Chaque chantier est étudié avec précision pour garantir un résultat fiable, durable et qui met en valeur votre propriété. Votre satisfaction est notre priorité."
          ]}
          buttons={[{ text: "En savoir plus", href: "#services" }]}
          buttonAnimation="slide-up"
          showBorder={true}
          useInvertedBackground={true}
        />
      </div>

      <div id="services" data-section="services">
        <FeatureCardTwentyOne
          title="Nos prestations"
          description="Des solutions complètes pour tous vos projets d'aménagement extérieur"
          tag="Expertise"
          accordionItems={[
            {
              id: "1",              title: "Béton désactivé",              content: "Le béton désactivé est un revêtement esthétique, solide et durable qui met en valeur vos extérieurs. Allées, terrasses, entrées de garage et contours de maison. Grâce à différentes couleurs et granulats, nous créons des surfaces uniques adaptées à votre maison."
            },
            {
              id: "2",              title: "Enrobé à chaud",              content: "L'enrobé à chaud offre une surface lisse, résistante et facile à entretenir. Disponible en noir ou rouge, il apporte une finition propre et durable à vos accès extérieurs. Idéal pour les allées, parkings et chemins privés."
            },
            {
              id: "3",              title: "Terrassement",              content: "Avant tout projet durable, un terrassement précis est indispensable. Nos équipes réalisent l'ensemble des travaux de préparation du sol avec rigueur: préparation terrain, nivellement, fondations et drainage."
            },
            {
              id: "4",              title: "Aménagement extérieur",              content: "Création d'allées complètes avec bordures, pavés, évacuation des eaux et puisards. Nous gérons tous les aspects de votre projet d'aménagement extérieur pour un résultat impeccable et fonctionnel."
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/top-view-clay-smudge_23-2148862855.jpg"
          imageAlt="Texture béton premium"
          mediaAnimation="opacity"
          useInvertedBackground={false}
          mediaPosition="left"
          buttons={[{ text: "Contactez-nous", href: "#contact" }]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="projects" data-section="projects">
        <ProductCardFour
          title="Nos réalisations"
          description="Chaque projet est unique. Nous adaptons les matériaux et les finitions à votre maison et à vos envies."
          tag="Portfolio"
          products={[
            {
              id: "1",              name: "Terrasse béton désactivé",              price: "Projet réalisé",              variant: "Villejust - Essonne",              imageSrc: "http://img.b2bpic.net/free-photo/contrasting-outdoor-textures_23-2149702187.jpg?_wi=1",              imageAlt: "Terrasse béton désactivé moderne"
            },
            {
              id: "2",              name: "Entrée garage rénovée",              price: "Projet réalisé",              variant: "Essonne",              imageSrc: "http://img.b2bpic.net/free-photo/night-park-with-people-sitting-chairs_140725-11122.jpg?_wi=1",              imageAlt: "Entrée garage béton désactivé"
            },
            {
              id: "3",              name: "Parking enrobé",              price: "Projet réalisé",              variant: "Hauts-de-Seine",              imageSrc: "http://img.b2bpic.net/free-photo/young-man-traveling-around-world_23-2148195160.jpg?_wi=1",              imageAlt: "Parking enrobé à chaud"
            },
            {
              id: "4",              name: "Allée maison",              price: "Projet réalisé",              variant: "Île-de-France",              imageSrc: "http://img.b2bpic.net/free-photo/full-shot-friends-hanging-out-together-suburbs_23-2149085438.jpg?_wi=1",              imageAlt: "Allée maison aménagement complet"
            }
          ]}
          gridVariant="two-columns-alternating-heights"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
          carouselMode="buttons"
          buttons={[{ text: "Voir plus de projets", href: "#contact" }]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="testimonials" data-section="testimonials">
        <TestimonialCardFive
          title="La satisfaction de nos clients est notre priorité"
          description="Découvrez les retours authentiques de nos clients satisfaits qui nous font confiance pour leurs projets d'aménagement."
          tag="Avis clients"
          testimonials={[
            {
              id: "1",              name: "Lucile Ruffe",              date: "Date: novembre 2024",              title: "Monsieur Follin est à l'écoute",              quote: "Monsieur Follin est à l'écoute et communique tout au long des travaux. Le planning a été respecté et le résultat est impeccable. Nous avons adoré notre nouvelle terrasse et recommandons vivement cette entreprise.",              tag: "Terrasse béton",              avatarSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-working-computer-outside-cafe_1303-18776.jpg",              avatarAlt: "Lucile Ruffe",              imageSrc: "http://img.b2bpic.net/free-photo/contrasting-outdoor-textures_23-2149702187.jpg?_wi=2",              imageAlt: "Terrasse réalisée pour Lucile"
            },
            {
              id: "2",              name: "Valérie L.",              date: "Date: octobre 2024",              title: "Entreprise très sérieuse",              quote: "Entreprise très sérieuse avec un excellent rapport qualité-prix. Nous adorons notre terrasse en béton désactivé. Nous leur confierons d'autres travaux sans hésiter. L'équipe était professionnelle et respectueuse de notre propriété.",              tag: "Béton désactivé",              avatarSrc: "http://img.b2bpic.net/free-photo/bearded-man_1303-5185.jpg",              avatarAlt: "Valérie L.",              imageSrc: "http://img.b2bpic.net/free-photo/contrasting-outdoor-textures_23-2149702187.jpg?_wi=3",              imageAlt: "Terrasse béton Valérie"
            },
            {
              id: "3",              name: "Florian Gailliegue",              date: "Date: septembre 2024",              title: "Très professionnels et de bon conseil",              quote: "Très professionnels, réactifs et de bon conseil. Travail de qualité réalisé dans les délais convenus. Équipe sérieuse et à l'écoute des besoins du client. Nous recommandons vivement FOLLIN BTP pour vos projets d'aménagement.",              tag: "Aménagement",              avatarSrc: "http://img.b2bpic.net/free-photo/cheerful-businesswomen-relaxing-cafe_53876-30774.jpg",              avatarAlt: "Florian Gailliegue",              imageSrc: "http://img.b2bpic.net/free-photo/night-park-with-people-sitting-chairs_140725-11122.jpg?_wi=2",              imageAlt: "Projet Florian"
            },
            {
              id: "4",              name: "Marie-Christine D.",              date: "Date: août 2024",              title: "Résultat impeccable et durable",              quote: "Travail impeccable, équipe professionnelle et courtoise. Les finitions sont soignées et respectent notre vision du projet. C'est une véritable plus-value pour notre propriété. Bravo à toute l'équipe FOLLIN BTP.",              tag: "Enrobé",              avatarSrc: "http://img.b2bpic.net/free-photo/front-view-cute-girl-looking-away_23-2148436134.jpg",              avatarAlt: "Marie-Christine D.",              imageSrc: "http://img.b2bpic.net/free-photo/young-man-traveling-around-world_23-2148195160.jpg?_wi=2",              imageAlt: "Projet Marie-Christine"
            },
            {
              id: "5",              name: "Philippe Martin",              date: "Date: juillet 2024",              title: "Experts reconnus de confiance",              quote: "FOLLIN BTP a transformé l'accès à notre maison. Expertise, professionnalisme et respect du délai. L'équipe nous a conseillé au mieux pour nos bétons désactivés. Très satisfait du rapport qualité-prix.",              tag: "Entrée maison",              avatarSrc: "http://img.b2bpic.net/free-photo/young-businesswoman-working-computer-outside-cafe_1303-18776.jpg",              avatarAlt: "Philippe Martin",              imageSrc: "http://img.b2bpic.net/free-photo/night-park-with-people-sitting-chairs_140725-11122.jpg?_wi=3",              imageAlt: "Projet Philippe"
            },
            {
              id: "6",              name: "Sophie Bernard",              date: "Date: juin 2024",              title: "Sérieux et respect des engagements",              quote: "Sérieux, professionnalisme et respect du planning. Les ouvriers ont laissé le chantier propre. Résultat final conforme aux attentes. Nous recommandons sans réserve cette excellente entreprise.",              tag: "Terrasse",              avatarSrc: "http://img.b2bpic.net/free-photo/bearded-man_1303-5185.jpg",              avatarAlt: "Sophie Bernard",              imageSrc: "http://img.b2bpic.net/free-photo/contrasting-outdoor-textures_23-2149702187.jpg?_wi=4",              imageAlt: "Projet Sophie"
            }
          ]}
          textboxLayout="default"
          useInvertedBackground={true}
          buttons={[{ text: "Lire tous les avis", href: "https://www.google.com/search?q=follin+btp+91" }]}
          buttonAnimation="slide-up"
        />
      </div>

      <div id="areas" data-section="areas">
        <MetricCardOne
          title="Nous intervenons dans toute l'Île-de-France"
          description="Basée à Villejust, l'entreprise FOLLIN intervient rapidement pour réaliser vos projets d'aménagement extérieur."
          tag="Zone d'intervention"
          metrics={[
            {
              id: "1",              value: "91",              title: "Essonne",              description: "Territoire principal d'intervention",              icon: MapPin
            },
            {
              id: "2",              value: "92",              title: "Hauts-de-Seine",              description: "Interventions régulières",              icon: Map
            },
            {
              id: "3",              value: "78",              title: "Yvelines",              description: "Zone couverte",              icon: Navigation
            },
            {
              id: "4",              value: "50+",              title: "Clients satisfaits",              description: "Depuis plusieurs années",              icon: Users
            }
          ]}
          gridVariant="uniform-all-items-equal"
          animationType="slide-up"
          textboxLayout="default"
          useInvertedBackground={false}
        />
      </div>

      <div id="process" data-section="process">
        <FeatureCardTwentyOne
          title="Notre méthode de travail"
          description="Une approche claire et professionnelle pour garantir un résultat durable et impeccable"
          tag="Processus"
          accordionItems={[
            {
              id: "1",              title: "Étude du projet",              content: "Nous vous rencontrons pour comprendre votre vision, vos contraintes et vos attentes. Évaluation précise du terrain et des conditions d'accès."
            },
            {
              id: "2",              title: "Implantation et traçage",              content: "Nos équipes établissent un plan précis sur le terrain, en respectant les accès existants et les normes en vigueur."
            },
            {
              id: "3",              title: "Terrassement",              content: "Préparation du sol : décapage, nivellement, compactage et mise en place des fondations robustes."
            },
            {
              id: "4",              title: "Mise en œuvre",              content: "Application des matériaux choisis avec précision : béton désactivé, enrobé ou aménagements spécifiques."
            },
            {
              id: "5",              title: "Finitions",              content: "Finitions précises et nettoyage complet du chantier. Vérification finale de la qualité et du respect des engagements."
            }
          ]}
          imageSrc="http://img.b2bpic.net/free-photo/heavy-excavator-digging-day-light-outdoors_23-2149194805.jpg"
          imageAlt="Terrassement professionnel"
          mediaAnimation="slide-up"
          useInvertedBackground={true}
          mediaPosition="right"
          buttons={[{ text: "Commencer votre projet", href: "#contact" }]}
          buttonAnimation="blur-reveal"
        />
      </div>

      <div id="contact" data-section="contact">
        <ContactFaq
          ctaTitle="Parlons de votre projet"
          ctaDescription="Contactez FOLLIN BTP 91 pour une consultation gratuite et un devis personnalisé. Nous vous répondons rapidement."
          ctaButton={{
            text: "Demander un devis",            href: "#"
          }}
          ctaIcon={Phone}
          faqs={[
            {
              id: "1",              title: "Comment obtenir un devis gratuit?",              content: "Contactez-nous par téléphone ou via ce formulaire. Nous vous proposons une visite de chantier gratuite et un devis détaillé sans engagement."
            },
            {
              id: "2",              title: "Combien de temps dure un chantier?",              content: "La durée varie selon l'ampleur du projet. Un terrassement simple peut prendre 2-3 jours, tandis qu'une terrasse complète peut prendre 1-2 semaines."
            },
            {
              id: "3",              title: "Proposez-vous une garantie?",              content: "Oui, tous nos travaux bénéficient d'une garantie décennale couvrant les défauts de construction et les dommages structurels."
            },
            {
              id: "4",              title: "Acceptez-vous les chèques et virements?",              content: "Nous acceptons tous les modes de paiement classiques : chèque, virement, espèces. Des acomptes peuvent être demandés selon le type de projet."
            }
          ]}
          useInvertedBackground={false}
          animationType="slide-up"
          accordionAnimationType="smooth"
        />
      </div>

      <div id="footer" data-section="footer">
        <FooterMedia
          imageSrc="http://img.b2bpic.net/free-photo/view-modern-construction-site_23-2151317234.jpg?_wi=1"
          imageAlt="Paysage professionnel FOLLIN BTP"
          logoText="FOLLIN BTP 91"
          copyrightText="© 2025 FOLLIN BTP 91 | Tous droits réservés"
          columns={[
            {
              title: "Services",              items: [
                { label: "Béton désactivé", href: "#services" },
                { label: "Enrobé à chaud", href: "#services" },
                { label: "Terrassement", href: "#services" },
                { label: "Aménagement extérieur", href: "#services" }
              ]
            },
            {
              title: "Entreprise",              items: [
                { label: "À propos", href: "#about" },
                { label: "Nos réalisations", href: "#projects" },
                { label: "Avis clients", href: "#testimonials" },
                { label: "Contact", href: "#contact" }
              ]
            },
            {
              title: "Contact",              items: [
                { label: "Villejust, Essonne", href: "#" },
                { label: "Devis gratuit", href: "#contact" },
                { label: "Mentions légales", href: "#" },
                { label: "Politique de confidentialité", href: "#" }
              ]
            }
          ]}
        />
      </div>
    </ThemeProvider>
  );
}
