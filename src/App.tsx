import { useEffect, useLayoutEffect, useState } from "react";

const A = "/assets/";

type Route =
  | "/"
  | "/branding"
  | "/visual"
  | "/ux-ui"
  | "/motion"
  | "/editorial"
  | "/fotografia"
  | "/sobre"
  | "/contato";

const routes: Route[] = [
  "/",
  "/branding",
  "/visual",
  "/ux-ui",
  "/motion",
  "/editorial",
  "/fotografia",
  "/sobre",
  "/contato",
];

function useRoute() {
  const current = (): Route => {
    const path = window.location.pathname.replace(/\/$/, "") || "/";
    return routes.includes(path as Route) ? (path as Route) : "/";
  };
  const [route, setRoute] = useState(current);
  useEffect(() => {
    history.scrollRestoration = "manual";
    const update = () => setRoute(current());
    window.addEventListener("popstate", update);
    return () => window.removeEventListener("popstate", update);
  }, []);
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [route]);
  return route;
}

function Link({
  to,
  children,
  className,
}: {
  to: Route;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <a
      className={className}
      href={to}
      onClick={(event) => {
        event.preventDefault();
        history.pushState({}, "", to);
        window.dispatchEvent(new PopStateEvent("popstate"));
      }}
    >
      {children}
    </a>
  );
}

function Header({ active }: { active?: "sobre" | "contato" }) {
  return (
    <header className="site-header">
      <Link className="header-mark" to="/">
        <img src={`${A}4ec2e.webp`} alt="Página inicial" />
      </Link>
      <nav aria-label="Navegação principal">
        <Link to="/branding">Projetos</Link>
        <Link className={active === "sobre" ? "active" : ""} to="/sobre">
          Sobre mim
        </Link>
        <Link className={active === "contato" ? "active" : ""} to="/contato">
          Contato
        </Link>
      </nav>
    </header>
  );
}

const categoryLinks: { label: string; route: Route; key: string }[] = [
  { label: "Branding", route: "/branding", key: "branding" },
  { label: "Visual", route: "/visual", key: "visual" },
  { label: "UX/UI", route: "/ux-ui", key: "ux-ui" },
  { label: "Motion", route: "/motion", key: "motion" },
  { label: "Editorial", route: "/editorial", key: "editorial" },
  { label: "Fotografia", route: "/fotografia", key: "fotografia" },
];

function CategoryNav({ active }: { active: string }) {
  return (
    <nav className="category-nav" aria-label="Categorias de projetos">
      {categoryLinks.map((item) => (
        <Link className={active === item.key ? "selected" : ""} key={item.key} to={item.route}>
          {item.label}
        </Link>
      ))}
    </nav>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-blur" aria-hidden>
        <img className="footer-shape footer-shape-1" src={`${A}e8e93.svg`} alt="" />
        <img className="footer-shape footer-shape-2" src={`${A}40d01.svg`} alt="" />
        <img className="footer-shape footer-shape-3" src={`${A}85eba.svg`} alt="" />
        <img className="footer-shape footer-shape-4" src={`${A}693bb.svg`} alt="" />
        <img className="footer-shape footer-shape-5" src={`${A}b439f.svg`} alt="" />
        <img className="footer-shape footer-shape-6" src={`${A}96e4a.svg`} alt="" />
      </div>
      <div className="socials">
        <a href="https://www.instagram.com/_yasminfw/" target="_blank" aria-label="Instagram">
          <img src={`${A}fb197.svg`} alt="" />
        </a>
        <a href="https://www.linkedin.com/in/yasminfw/" target="_blank" aria-label="LinkedIn">
          <img src={`${A}6b0a0.svg`} alt="" />
        </a>
        <a href="https://www.behance.net/yasminfw" target="_blank" aria-label="Behance">
          <img src={`${A}05abe.webp`} alt="" />
        </a>
      </div>
    </footer>
  );
}

function PageTitle({ children }: { children: React.ReactNode }) {
  return (
    <div className="page-title">
      <img src={`${A}96b2c.svg`} alt="" />
      <h1>{children}</h1>
    </div>
  );
}

function ProjectShell({ active, children }: { active: string; children: React.ReactNode }) {
  const title = categoryLinks.find((item) => item.key === active)?.label ?? active;
  return (
    <div className="page">
      <main className="project-main">
        <CategoryNav active={active} />
        <PageTitle>{title}</PageTitle>
        {children}
      </main>
      <Footer />
    </div>
  );
}

const recent = [
  {
    title: "Monster Nebula",
    text: "Um projeto de design que investiga identidade visual e sistema gráfico, combinando elementos orgânicos e uma paleta expressiva para garantir coesão e reconhecimento da marca.",
    image: "3b8dc.webp",
    color: "#f1e6ef",
    to: "/visual" as Route,
    crop: "monster",
  },
  {
    title: "Revista Historiano",
    text: "Projeto acadêmico concebido a partir de princípios de design editorial, com foco em organização da informação, fluidez de leitura e coerência visual.",
    image: "0f0b2.webp",
    color: "#fbf8e6",
    to: "/editorial" as Route,
    crop: "",
  },
  {
    title: "Lunari - Marca fictícia",
    text: "Projeto de identidade visual desenvolvido para uma marca de cosméticos, focada no minimalismo, consistência visual e construção de uma estética sofisticada e funcional.",
    image: "4f0e1.webp",
    color: "#dbe6ea",
    to: "/branding" as Route,
    crop: "",
  },
];

const homeGallery = [
  [
    ["93bb3.webp", 613],
    ["e5c22.webp", 434],
    ["fff8c.webp", 115],
    ["58eea.webp", 176],
    ["3cb55.webp", 335],
    ["e2181.webp", 261],
    ["bc68e.webp", 374],
  ],
  [
    ["61987.webp", 553],
    ["ffac0.webp", 295],
    ["514ee.webp", 342],
    ["254d7.webp", 317],
    ["154f1.webp", 378],
    ["1eca0.webp", 253],
  ],
] as const;

function MarqueeRow({
  images,
  reverse = false,
}: {
  images: (typeof homeGallery)[number];
  reverse?: boolean;
}) {
  return (
    <div className={`marquee-row ${reverse ? "reverse" : ""}`}>
      <div className="marquee-track">
        {[...images, ...images].map(([image, width], index) => (
          <img
            key={`${image}-${index}`}
            src={`${A}${image}`}
            alt=""
            style={{ width }}
            aria-hidden={index >= images.length}
          />
        ))}
      </div>
    </div>
  );
}

function ArrowButton({ to, children }: { to: Route; children: React.ReactNode }) {
  return (
    <Link className="arrow-button" to={to}>
      <span>{children}</span>
      <img src={`${A}237d6.svg`} alt="" />
    </Link>
  );
}

function Home() {
  return (
    <div className="home">
      <main>
        <section className="home-hero">
          <img className="hero-blob" src={`${A}959f3.svg`} alt="" />
          <img className="hero-logo" src={`${A}cd4bc.webp`} alt="Yasmin Figueirêdo Waechter" />
        </section>
        <section className="home-collage" aria-label="Seleção de projetos">
          <MarqueeRow images={homeGallery[0]} />
          <MarqueeRow images={homeGallery[1]} reverse />
        </section>
        <section className="recent">
          <h2>Projetos recentes</h2>
          <div className="recent-grid">
            {recent.map((item) => (
              <Link className="recent-card" key={item.title} to={item.to}>
                <article style={{ background: item.color }}>
                  <div className={`card-image ${item.crop ?? ""}`}>
                    <img src={`${A}${item.image}`} alt="" />
                  </div>
                  <div className="card-body">
                    <div>
                      <h3>{item.title}</h3>
                      <p>{item.text}</p>
                    </div>
                    <span>Veja mais sobre →</span>
                  </div>
                </article>
              </Link>
            ))}
          </div>
        </section>
        <div className="home-actions">
          <ArrowButton to="/branding">Veja meu trabalho</ArrowButton>
          <ArrowButton to="/sobre">Veja mais sobre mim</ArrowButton>
        </div>
      </main>
      <Footer />
    </div>
  );
}

type GallerySection = {
  title: string;
  paragraphs: string[];
  columns: string[][];
};

const branding: GallerySection[] = [
  {
    title: "Lunari",
    paragraphs: [
      "Marca fictícia de produtos de autocuidado, a Lunari foi criada como uma marca de cosméticos voltada ao uso diário, com foco no essencial e na delicadeza. A identidade da marca foi construída sobre uma paleta minimalista - focada em tons de cinza e azul-marinho - e em embalagens de acabamento fosco, que transmitem suavidade e sobriedade.",
      "A escolha do nome “Lunari” remete ao ciclo da lua, símbolo de constância, renovação e sutileza - valores que orientam tanto a linguagem visual quanto o desenvolvimento dos produtos. O slogan “Beleza que se move com sutileza” resume a proposta da marca.",
    ],
    columns: [
      ["dac1f.webp", "ac958.webp", "3fe7d.webp"],
      ["385d9.webp", "f205d.webp"],
      ["254d7.webp", "58928.webp"],
    ],
  },
  {
    title: "Falar livremente",
    paragraphs: [
      "O projeto de identidade visual foi construído a partir do conceito Falar Livremente, fundamentado na associação livre, princípio central da psicologia e da psicanálise. A marca busca traduzir visualmente o ato de expressar pensamentos de forma espontânea, sem censura, respeitando o tempo e a subjetividade de cada indivíduo.",
      "A construção do logotipo acompanha esse conceito por meio de traços sutis e orgânicos. A paleta cromática prioriza tonalidades de azul e cores suaves, associadas ao relaxamento, ao acolhimento e à liberdade de expressão.",
    ],
    columns: [
      ["44bb4.webp", "622c8.webp", "0ca1d.webp"],
      ["1e1be.webp", "d3e33.webp", "25473.webp"],
      ["1eca0.webp", "712dc.webp"],
    ],
  },
  {
    title: "YFW Art & Design",
    paragraphs: [
      "YFW Art & Design foi minha primeira marca pessoal como designer e artista, criada para representar minha essência criativa e minha vontade de explorar diferentes linguagens visuais. O projeto surgiu com uma proposta experimental e expressiva, reunindo design e arte em uma identidade visual marcante.",
      "Desenvolvida integralmente do zero durante uma cadeira na graduação, a marca funcionou como um espaço de experimentação. O projeto contribuiu significativamente para meu aprendizado sobre construção de identidade visual, coerência estética e aplicabilidade.",
    ],
    columns: [
      ["59ad4.webp", "656f4.webp"],
      ["154f1.webp", "a82ec.webp"],
      ["2992b.webp", "4e8f9.webp"],
    ],
  },
];

function TextGallery({ section }: { section: GallerySection }) {
  return (
    <section className="text-gallery">
      <div className="section-copy">
        <h2>{section.title}</h2>
        {section.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      <div className="masonry">
        {section.columns.map((column, columnIndex) => (
          <div className="masonry-column" key={columnIndex}>
            {column.map((image) => (
              <img key={image} src={`${A}${image}`} alt="" />
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

function Branding() {
  return (
    <ProjectShell active="branding">
      <div className="project-content">
        {branding.map((section) => (
          <TextGallery key={section.title} section={section} />
        ))}
      </div>
    </ProjectShell>
  );
}

const visualLead: GallerySection = {
  title: "Campanha Visual: Monster Nebula",
  paragraphs: [
    "O projeto Juice Monster Nebula nasceu de uma análise estratégica da marca, onde identifiquei a oportunidade de explorar a estética galáctica: uma vertente visual potente, mas ainda pouco explorada pela Monster. O processo de ideação começou com a definição do nome e da combinação de sabores.",
    "Na etapa de execução, utilizei o Adobe Illustrator para desenvolver a estampa da lata e o Adobe Photoshop para criar os pôsteres. O objetivo principal foi a integração total com o branding da Monster, estudando a linguagem visual, os efeitos de luz e a tipografia da marca.",
  ],
  columns: [
    ["3b8dc.webp", "61987.webp"],
    ["97628.webp", "51a04.webp", "a0e65.webp"],
    ["9641a.webp", "4c44b.webp"],
  ],
};

const visualRows = [
  {
    title: "Reciflora",
    text: "Desenvolvido como um projeto acadêmico com o objetivo de criar um rapport inspirado na identidade de Recife e Pernambuco, o Reciflora é uma celebração da biodiversidade local.",
    image: "58eea.webp",
  },
  {
    title: "Cartaz Promocional: My Little Pony (Redesign)",
    text: "Este projeto acadêmico teve como objetivo criar um cartaz promocional para a série My Little Pony, focado no arco 'O Império de Cristal'. Desenvolvido inteiramente no Adobe Photoshop.",
    image: "24554.webp",
    href: "https://drive.google.com/file/d/1g3A8MeyB3_fIlFotXQ7_8FTZsgKs2x00/view?usp=sharing",
  },
  {
    title: "A Chita na história e teoria do design",
    text: "Este infográfico foi desenvolvido para narrar visualmente a trajetória histórica e cultural do tecido Chita, uma manifestação clara do design no dia a dia brasileiro.",
    image: "05e09.webp",
    href: "https://drive.google.com/file/d/1ovT3Dwn3xOONXtoj2KySOKDdMvkpUePf/view?usp=sharing",
  },
  {
    title: "Cartaz modelo 3D: Guarda sol",
    text: "Desenvolvido na disciplina de Representação Tridimensional, este projeto teve como objetivo a modelagem técnica de um produto utilizando a plataforma Onshape.",
    image: "c03ad.webp",
    href: "https://drive.google.com/file/d/1ZK6K3sqqgZJjxA-X4bWxREHDUs3IZel_/view?usp=sharing",
  },
];

function Visual() {
  return (
    <ProjectShell active="visual">
      <div className="project-content">
        <TextGallery section={visualLead} />
        <div className="feature-rows">
          {visualRows.map((row, index) => (
            <article className={`feature-row ${index % 2 ? "reverse" : ""}`} key={row.title}>
              <div>
                <h2>{row.title}</h2>
                <p>{row.text}</p>
                {row.href && (
                  <a className="dark-button" href={row.href} target="_blank">
                    Veja mais
                  </a>
                )}
              </div>
              <img src={`${A}${row.image}`} alt="" />
            </article>
          ))}
        </div>
      </div>
    </ProjectShell>
  );
}

const uxSections: GallerySection[] = [
  {
    title: "Mentora: Plataforma de cursos",
    paragraphs: [
      "A Mentora foi desenvolvida como uma plataforma educacional fictícia pensada para tornar o aprendizado mais acessível, fluido e menos intimidante para pessoas com diferentes idades e níveis de familiaridade com tecnologia.",
      "A identidade da Mentora foi construída para reforçar essa proposta de acolhimento e continuidade, utilizando elementos gráficos baseados em curvas, que simbolizam caminho, progresso e aprendizado no próprio ritmo do usuário.",
    ],
    columns: [["ff1aa.webp", "8fd76.webp", "514ee.webp", "17a9f.webp", "ca0cb.webp"], ["892c0.webp"]],
  },
  {
    title: "Acervo Relicário",
    paragraphs: [
      "O Relicário Sebo é um ecossistema digital idealizado para preencher uma lacuna crítica no mercado literário brasileiro: o acesso democratizado e segmentado à literatura de nicho para o público jovem.",
    ],
    columns: [["7a0eb.webp", "93bb3.webp", "b1eaf.webp"], ["67123.webp"]],
  },
  {
    title: "CondCESAR",
    paragraphs: [
      "O Condesar foi desenvolvido como um trabalho acadêmico com o objetivo de projetar um protótipo de aplicativo para gestão de um condomínio, centralizando funcionalidades essenciais do dia a dia dos moradores.",
    ],
    columns: [["6e660.webp"], ["fff8c.webp"], ["692f3.webp"]],
  },
];

function UxUi() {
  return (
    <ProjectShell active="ux-ui">
      <div className="project-content">
        {uxSections.map((section) => (
          <TextGallery key={section.title} section={section} />
        ))}
      </div>
    </ProjectShell>
  );
}

function Motion() {
  return (
    <ProjectShell active="motion">
      <div className="coming-soon">Em breve...</div>
    </ProjectShell>
  );
}

function Editorial() {
  return (
    <ProjectShell active="editorial">
      <section className="editorial">
        <h2>Revista Historiano - Design de embalagens</h2>
        <p>
          A Revista Historiano é fruto de um projeto acadêmico interdisciplinar que integrou três
          cadeiras distintas ao longo de um período. Com o tema central focado em Design de
          Embalagem, a publicação explora desde a evolução histórica até a funcionalidade e estética
          dos invólucros modernos.
        </p>
        <p>
          Para traduzir visualmente a vasta gama de opções e criatividade que o setor de embalagens
          oferece, adotamos uma estética maximalista e colorida. Utilizei o Adobe InDesign para a
          diagramação estrutural e o Adobe Photoshop para o tratamento de imagens.
        </p>
        <div className="button-row">
          <a
            className="dark-button"
            href="https://drive.google.com/file/d/1Cs-hkma6D_3k7Eujcb1G2ndHs1n79m7e/view?usp=sharing"
            target="_blank"
          >
            Veja a revista completa
          </a>
          {/* O segundo destino fornecido no Figma é inválido ("https://H"), portanto permanece sem navegação. */}
          <span className="dark-button pending">Veja mais sobre o processo</span>
        </div>
        <div className="editorial-gallery">
          <div className="editorial-column">
            {["683c4.webp", "3cb55.webp"].map((image) => (
              <img key={image} src={`${A}${image}`} alt="" />
            ))}
          </div>
          <div className="editorial-column">
            {["dc143.webp", "e3e87.webp", "a11e4.webp"].map((image) => (
              <img key={image} src={`${A}${image}`} alt="" />
            ))}
          </div>
        </div>
      </section>
    </ProjectShell>
  );
}

function Photography() {
  return (
    <ProjectShell active="fotografia">
      <div className="photo-grid">
        {[
          "4f41d.webp",
          "32db6.webp",
          "424d7.webp",
          "73d7d.webp",
          "d27e7.webp",
          "ba246.webp",
          "8ca8c.webp",
          "f3b91.webp",
        ].map((image) => (
          <img key={image} src={`${A}${image}`} alt="" />
        ))}
      </div>
    </ProjectShell>
  );
}

const personalPhotos = [
  { image: "661ea.webp", width: 365, height: 243, crop: "" },
  { image: "b7aee.webp", width: 365, height: 243, crop: "" },
  { image: "0fc81.webp", width: 160, height: 243, crop: "" },
  { image: "1362e.webp", width: 206, height: 243, crop: "photo-crop-1362e" },
  { image: "9d367.webp", width: 349, height: 243, crop: "photo-crop-9d367" },
  { image: "d03df.webp", width: 219, height: 251, crop: "" },
  { image: "03181.webp", width: 182, height: 251, crop: "photo-crop-03181" },
  { image: "38b81.webp", width: 133, height: 251, crop: "" },
  { image: "e5ab6.webp", width: 183, height: 251, crop: "" },
] as const;

function PersonalPhotoCarousel() {
  return (
    <div className="about-collage" aria-label="Carrossel de fotografias pessoais">
      <div className="about-collage-track">
        {[...personalPhotos, ...personalPhotos].map((photo, index) => (
          <div
            className={`about-photo ${photo.crop}`}
            key={`${photo.image}-${index}`}
            style={{ width: photo.width, height: photo.height }}
            aria-hidden={index >= personalPhotos.length}
          >
            <img src={`${A}${photo.image}`} alt="" />
          </div>
        ))}
      </div>
    </div>
  );
}

function About() {
  return (
    <div className="page compact">
      <main>
        <PageTitle>Sobre mim</PageTitle>
        <section className="about-body">
          <PersonalPhotoCarousel />
          <div className="about-copy">
            <img className="rotating-flower" src={`${A}ec14e.webp`} alt="" />
            <p>
              <strong>Olá! Eu me chamo Yasmin</strong>,<br />
              tenho 20 anos e sou estudante de Design na CESAR School. Desenvolvo projetos autorais
              que equilibram clareza visual e funcionalidade, sempre guiada por uma sensibilidade
              estética, que valoriza tanto o processo criativo quanto a experiência final do
              usuário.
            </p>
          </div>
          <a
            className="arrow-button"
            href="https://drive.google.com/file/d/12U9t5k8wqenSNDwTuhggEjyG3mDDK6FW/view?usp=sharing"
          >
            <span>Veja meu currículo</span>
            <img src={`${A}237d6.svg`} alt="" />
          </a>
        </section>
      </main>
      <Footer />
    </div>
  );
}

function Contact() {
  const cards = [
    ["f06b2.svg", "Pernambuco - Recife"],
    ["baebb.svg", "yasmin.yfw@gmail.com"],
    ["187fb.svg", "81 9 9295-8399"],
  ];
  return (
    <div className="page compact">
      <main>
        <PageTitle>Contato</PageTitle>
        <section className="contacts">
          {cards.map(([icon, text]) => (
            <div className="contact-card" key={text}>
              <img src={`${A}${icon}`} alt="" />
              <span>{text}</span>
            </div>
          ))}
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  const route = useRoute();
  const pages: Record<Route, React.ReactNode> = {
    "/": <Home />,
    "/branding": <Branding />,
    "/visual": <Visual />,
    "/ux-ui": <UxUi />,
    "/motion": <Motion />,
    "/editorial": <Editorial />,
    "/fotografia": <Photography />,
    "/sobre": <About />,
    "/contato": <Contact />,
  };
  const active = route === "/sobre" ? "sobre" : route === "/contato" ? "contato" : undefined;
  return (
    <>
      <Header active={active} />
      {pages[route]}
    </>
  );
}
