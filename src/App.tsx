type Service = {
  title: string;
  description: string;
  icon: string;
  image: string;
  alt: string;
};

type GalleryItem = {
  label: string;
  image: string;
  alt: string;
};

type Testimonial = {
  text: string;
  name: string;
  meta: string;
  avatar: string;
};

const navLinks = ["Accueil", "Services", "Portfolio", "À propos", "Contact"];

const services: Service[] = [
  {
    title: "Mariages",
    description:
      "Du mariage civil à la réception de gala, nous créons la cérémonie parfaite qui reflète votre histoire d'amour unique.",
    icon: "♡",
    image:
      "https://storage.googleapis.com/banani-generated-images/generated-images/aa98d1be-3243-4184-aa8f-a27c4fb736ee.jpg",
    alt: "Cérémonie de mariage élégante avec roses blanches et chandeliers dorés",
  },
  {
    title: "Événements d'Entreprise",
    description:
      "Séminaires, lancements de produits, galas corporate : nous sublimons votre image de marque à travers des événements mémorables.",
    icon: "▣",
    image:
      "https://storage.googleapis.com/banani-generated-images/generated-images/9572f92e-5249-4c9a-a67f-ba7815ec77d0.jpg",
    alt: "Dîner de gala corporate dans une salle luxueuse",
  },
  {
    title: "Anniversaires & Galas",
    description:
      "Célébrez chaque anniversaire avec l'éclat qu'il mérite. Nous transformons vos moments personnels en soirées inoubliables.",
    icon: "✦",
    image:
      "https://storage.googleapis.com/banani-generated-images/generated-images/de014661-b410-49d8-b948-164779d555fe.jpg",
    alt: "Décoration d'anniversaire de luxe avec ballons dorés et champagne",
  },
];

const gallery: GalleryItem[] = [
  {
    label: "Mariage Blanc & Or",
    image:
      "https://storage.googleapis.com/banani-generated-images/generated-images/301aec77-8b55-462e-9032-51a0c513539e.jpg",
    alt: "Grande réception de mariage décorée de fleurs blanches et lustres",
  },
  {
    label: "Gala Corporate 2024",
    image:
      "https://storage.googleapis.com/banani-generated-images/generated-images/5ef44c30-4d2c-4975-ae12-1ae1086dc232.jpg",
    alt: "Table de gala corporate bleu et or avec bougies",
  },
  {
    label: "Anniversaire Prestige",
    image:
      "https://storage.googleapis.com/banani-generated-images/generated-images/3e6ba077-63ba-4e38-b3e2-8fa9afec1a87.jpg",
    alt: "Décor d'anniversaire de luxe avec arche de ballons dorés",
  },
  {
    label: "Cérémonie en Plein Air",
    image:
      "https://storage.googleapis.com/banani-generated-images/generated-images/162ea62a-2d42-4e39-8fd3-97c589532184.jpg",
    alt: "Allée de cérémonie extérieure avec pétales de roses blanches",
  },
  {
    label: "Cocktail Dînatoire",
    image:
      "https://storage.googleapis.com/banani-generated-images/generated-images/6c2d0df7-b3a5-4fc5-a7a0-230d2fdd2ef0.jpg",
    alt: "Réception cocktail luxueuse avec bar élégant et champagne",
  },
];

const testimonials: Testimonial[] = [
  {
    text: "Christ-Ange Empire a transformé notre mariage en un conte de fées. Chaque détail était parfait, de la décoration florale aux lumières dorées. Un professionnalisme hors pair !",
    name: "Sophie & Julien M.",
    meta: "Mariage - Juin 2024",
    avatar:
      "https://storage.googleapis.com/banani-avatars/avatar%2Ffemale%2F25-35%2FAfrican%2F3",
  },
  {
    text: "Notre gala annuel a atteint un niveau d'excellence inégalé. L'équipe a su capter l'essence de notre marque et la traduire en une expérience visuelle et sensorielle unique.",
    name: "Pierre Dumont",
    meta: "Gala Entreprise - Mars 2024",
    avatar:
      "https://storage.googleapis.com/banani-avatars/avatar%2Fmale%2F35-50%2FEuropean%2F1",
  },
  {
    text: "Pour mes 40 ans, je voulais quelque chose d'exceptionnel. Christ-Ange Empire a dépassé toutes mes attentes. Une soirée gravée dans ma mémoire pour toujours.",
    name: "Isabelle Kouamé",
    meta: "Anniversaire 40 ans - Août 2024",
    avatar:
      "https://storage.googleapis.com/banani-avatars/avatar%2Ffemale%2F35-50%2FAfrican%2F7",
  },
];

function Brand({ footer = false }: { footer?: boolean }) {
  return (
    <a className={`brand ${footer ? "brand--footer" : ""}`} href="#top" aria-label="Christ-Ange Empire - accueil">
      <span className="brand__mark" aria-hidden="true">
        ✦
      </span>
      <span className="brand__copy">
        <span className="brand__name">Christ-Ange Empire</span>
        <span className="brand__tagline">Agence Événementielle</span>
      </span>
    </a>
  );
}

function Header() {
  return (
    <header className="site-header">
      <Brand />
      <nav className="main-nav" aria-label="Navigation principale">
        {navLinks.map((link) => (
          <a className={link === "Accueil" ? "active" : ""} href={`#${link.toLowerCase().replace("à propos", "apropos")}`} key={link}>
            {link}
          </a>
        ))}
      </nav>
      <a className="header-cta" href="#contact">
        Planifier mon événement
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <img
        className="hero__image"
        src="https://storage.googleapis.com/banani-generated-images/generated-images/f514409e-7c7e-4f88-9592-78102e40c60b.jpg"
        alt="Salle de réception luxueuse avec lumières dorées et arrangements floraux"
      />
      <div className="hero__overlay" />
      <div className="hero__content">
        <p className="hero__badge">✦ Excellence & Élégance depuis 2015</p>
        <h1>
          Chaque moment mérite d'être <em>inoubliable</em>
        </h1>
        <p className="hero__lead">
          Christ-Ange Empire orchestre vos événements les plus précieux avec une expertise raffinée, un sens du détail absolu et une passion sans égale pour l'excellence.
        </p>
        <div className="hero__actions">
          <a className="button button--gold" href="#contact">
            Planifier mon événement
          </a>
          <a className="showreel-link" href="#portfolio">
            <span className="play-circle" aria-hidden="true">
              ▶
            </span>
            Voir notre showreel
          </a>
        </div>
      </div>
      <div className="hero__stats" aria-label="Statistiques de l'agence">
        <div>
          <strong>500+</strong>
          <span>Événements</span>
        </div>
        <div>
          <strong>98%</strong>
          <span>Satisfaction</span>
        </div>
        <div>
          <strong>9 ans</strong>
          <span>d'Expertise</span>
        </div>
      </div>
    </section>
  );
}

function SectionHeader({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
}) {
  return (
    <div className="section-header">
      <span>{eyebrow}</span>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
}

function Services() {
  return (
    <section className="section services" id="services">
      <SectionHeader
        eyebrow="— Nos Savoir-Faire —"
        title={
          <>
            Des événements taillés
            <br />
            sur mesure pour vous
          </>
        }
        description="De la première idée au dernier détail, nous concevons des expériences uniques qui reflètent votre vision."
      />
      <div className="services__grid">
        {services.map((service) => (
          <article className="service-card" key={service.title}>
            <div className="service-card__image">
              <img src={service.image} alt={service.alt} />
            </div>
            <div className="service-card__body">
              <span className="service-card__icon" aria-hidden="true">
                {service.icon}
              </span>
              <h3>{service.title}</h3>
              <p>{service.description}</p>
              <a href="#contact">Découvrir <span aria-hidden="true">→</span></a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Gallery() {
  return (
    <section className="section gallery" id="portfolio">
      <SectionHeader
        eyebrow="— Notre Portfolio —"
        title={
          <>
            Nos plus belles
            <br />
            réalisations
          </>
        }
        description="Chaque image raconte une histoire de passion, de précision et d'excellence absolue."
      />
      <div className="gallery__grid">
        {gallery.map((item) => (
          <figure className="gallery__item" key={item.label}>
            <img src={item.image} alt={item.alt} />
            <figcaption>{item.label}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="section testimonials" id="apropos">
      <SectionHeader
        eyebrow="— Témoignages —"
        title={
          <>
            Ce que disent
            <br />
            nos clients
          </>
        }
        description="La satisfaction de nos clients est notre plus grande fierté."
      />
      <div className="testimonials__grid">
        {testimonials.map((testimonial) => (
          <article className="testimonial-card" key={testimonial.name}>
            <div className="stars" aria-label="5 étoiles">
              ★★★★★
            </div>
            <p>“{testimonial.text}”</p>
            <footer>
              <img src={testimonial.avatar} alt="" />
              <div>
                <strong>{testimonial.name}</strong>
                <span>{testimonial.meta}</span>
              </div>
            </footer>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer" id="contact">
      <div className="site-footer__top">
        <div>
          <Brand footer />
          <p className="footer-desc">
            Nous créons des événements d'exception qui marquent les esprits et touchent les cœurs. Votre vision, notre passion.
          </p>
          <div className="socials" aria-label="Réseaux sociaux">
            {["Instagram", "Facebook", "YouTube", "LinkedIn"].map((item) => (
              <a href="#contact" aria-label={item} key={item}>
                {item.slice(0, 2)}
              </a>
            ))}
          </div>
        </div>
        <FooterColumn title="Services" links={["Mariages", "Événements Corporate", "Anniversaires & Galas", "Cocktails & Réceptions", "Baptêmes & Communions"]} />
        <FooterColumn title="Agence" links={["Notre histoire", "L'équipe", "Portfolio", "Presse & Médias", "Carrières"]} />
        <div>
          <h2>Contact</h2>
          <address>
            Paris, Île-de-France
            <br />
            +33 1 23 45 67 89
            <br />
            <a href="mailto:contact@christange-empire.fr">contact@christange-empire.fr</a>
          </address>
          <a className="button button--gold footer-button" href="#devis">
            Demander un devis
          </a>
        </div>
      </div>
      <div className="site-footer__bottom">
        <span>© 2025 Christ-Ange Empire. Tous droits réservés.</span>
        <span>
          Conçu par <b><a href="https://github.com/riedsteeve/" className="text-yellow-800">RiedSteeve</a> & <a href="https://github.com/stelvix">Stelvix</a></b> en collaboration avec Christ-Ange Empire
        </span>
      </div>
    </footer>
  );
}

function FooterColumn({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h2>{title}</h2>
      <ul>
        {links.map((link) => (
          <li key={link}>
            <a href="#contact">{link}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Gallery />
        <Testimonials />
      </main>
      <Footer />
    </>
  );
}
