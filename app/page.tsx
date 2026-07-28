const clinicName = "Clínica de Estética Thayse Mikaelli";
const whatsapp = "5583991992780";
const phone = "(83) 99199-2780";
const instagramHandle = "@clinicatm.joaopessoa";
const address =
  "R. Cassimiro de Abreu, 56, Techne Mall Brisamar, Brisamar, João Pessoa - PB, 58033-330";
const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  "https://clinica-thayse-mikaelli.vercel.app";

const buildWhatsappLink = (message: string, campaign: string) =>
  `https://wa.me/${whatsapp}?text=${encodeURIComponent(
    message,
  )}&utm_source=site&utm_medium=botao&utm_campaign=${campaign}`;

const links = {
  hero: buildWhatsappLink(
    `Olá! Vim pelo site da ${clinicName} e gostaria de agendar minha avaliação.`,
    "hero",
  ),
  tratamentos: buildWhatsappLink(
    `Olá! Vim pelo site da ${clinicName}, vi os tratamentos e quero saber qual é o mais indicado para mim.`,
    "tratamentos",
  ),
  diferenciais: buildWhatsappLink(
    `Olá! Vim pelo site da ${clinicName} e gostaria de conversar com a equipe sobre os tratamentos.`,
    "diferenciais",
  ),
  resultados: buildWhatsappLink(
    `Olá! Vim pelo site da ${clinicName}, vi a proposta de acompanhamento e gostaria de avaliar o meu caso.`,
    "resultados",
  ),
  depoimentos: buildWhatsappLink(
    `Olá! Vim pelo site da ${clinicName} e quero tirar uma dúvida antes de agendar.`,
    "depoimentos",
  ),
  agendamento: buildWhatsappLink(
    `Olá! Vim pelo site da ${clinicName} e quero agendar minha avaliação. Quais horários estão disponíveis?`,
    "agendamento",
  ),
  contato: buildWhatsappLink(
    `Olá! Vim pelo site da ${clinicName} e gostaria de falar com a equipe.`,
    "contato",
  ),
  phone: "tel:+5583991992780",
  instagram: "https://www.instagram.com/clinicatm.joaopessoa/",
  map: `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    address,
  )}`,
};

const treatments = [
  {
    number: "01",
    title: "Firmeza e estímulo de colágeno",
    description:
      "Tecnologia aplicada para melhorar a sustentação, a firmeza e a qualidade da pele.",
    items: [
      "Ultrassom microfocado",
      "Tratamento da flacidez",
      "Estímulo de colágeno",
      "Procedimentos faciais",
    ],
    interest: "firmeza-e-colageno",
  },
  {
    number: "02",
    title: "Limpeza e cuidados com a pele",
    description:
      "Protocolos pensados para a saúde, a renovação e a aparência da sua pele.",
    items: [
      "Limpeza de pele",
      "Limpeza de pele Premium",
      "Avaliação estética facial",
      "Cuidados faciais",
    ],
    interest: "cuidados-faciais",
  },
  {
    number: "03",
    title: "Tratamentos corporais",
    description:
      "Cuidados personalizados para valorizar o corpo e acompanhar cada evolução.",
    items: [
      "Procedimentos corporais",
      "Avaliação estética corporal",
      "Protocolos individualizados",
      "Acompanhamento da evolução",
    ],
    interest: "tratamentos-corporais",
  },
  {
    number: "04",
    title: "Bem-estar e autocuidado",
    description:
      "Experiências pensadas para proporcionar relaxamento, conforto e cuidado integral.",
    items: [
      "Massagem relaxante",
      "Sessões de autocuidado",
      "Ambiente confortável",
      "Atendimento acolhedor",
    ],
    interest: "bem-estar",
  },
];

const differentials = [
  {
    number: "01",
    title: "Alta tecnologia",
    description:
      "Tecnologias modernas aplicadas aos cuidados faciais e corporais.",
  },
  {
    number: "02",
    title: "Atendimento humanizado",
    description:
      "Escuta atenta e uma experiência direcionada às suas necessidades.",
  },
  {
    number: "03",
    title: "Equipe qualificada",
    description:
      "Profissionais experientes em diferentes áreas de estética e bem-estar.",
  },
  {
    number: "04",
    title: "Excelência comprovada",
    description:
      "Nota 5,0 no Google, construída em 159 experiências compartilhadas.",
  },
];

function SectionWave({ fill = "#ffffff" }: { fill?: string }) {
  return (
    <svg
      className="section-wave"
      viewBox="0 0 1440 110"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M0,64 C240,110 480,8 720,32 C960,56 1200,104 1440,56 L1440,110 L0,110 Z"
        fill={fill}
      />
    </svg>
  );
}

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HealthAndBeautyBusiness",
    name: clinicName,
    image: `${siteUrl}/assets/images/foto-hero.jpg`,
    telephone: "+55 83 99199-2780",
    url: siteUrl,
    address: {
      "@type": "PostalAddress",
      streetAddress: "R. Cassimiro de Abreu, 56, Techne Mall Brisamar",
      addressLocality: "João Pessoa",
      addressRegion: "PB",
      postalCode: "58033-330",
      addressCountry: "BR",
    },
    sameAs: [links.instagram],
    openingHours: ["Mo-Fr 09:00-18:00", "Sa 09:00-13:00"],
  };

  return (
    <>
      <script
        dangerouslySetInnerHTML={{
          __html: "document.documentElement.classList.add('js');",
        }}
      />

      <header className="site-header">
        <div className="header-inner">
          <a className="brand" href="#inicio" aria-label="Ir para o início">
            <span className="brand-mark" aria-hidden="true">
              TM
            </span>
            <span className="brand-copy">
              <strong>Thayse Mikaelli</strong>
              <span>Estética avançada</span>
            </span>
          </a>

          <nav className="desktop-nav" aria-label="Navegação principal">
            <a href="#tratamentos">Tratamentos</a>
            <a href="#diferenciais">Diferenciais</a>
            <a href="#thayse-mikaelli">A clínica</a>
            <a href="#contato">Contato</a>
          </nav>

          <a
            className="button button-primary header-cta"
            href={links.agendamento}
            target="_blank"
            rel="noreferrer"
            data-track="click_whatsapp_agendamento"
          >
            Agendar avaliação
          </a>

          <details className="mobile-menu">
            <summary aria-label="Abrir menu">
              <span />
              <span />
              <span />
            </summary>
            <nav aria-label="Navegação mobile">
              <a href="#inicio">Início</a>
              <a href="#tratamentos">Tratamentos</a>
              <a href="#diferenciais">Diferenciais</a>
              <a href="#thayse-mikaelli">A clínica</a>
              <a href="#contato">Contato</a>
              <a
                className="button button-primary button-wide"
                href={links.agendamento}
                target="_blank"
                rel="noreferrer"
                data-track="click_whatsapp_agendamento"
              >
                Agendar avaliação
              </a>
            </nav>
          </details>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio">
          <div className="hero-pattern" aria-hidden="true" />
          <div className="hero-media" aria-hidden="true">
            <img
              src="/assets/images/foto-hero.jpg"
              width="1080"
              height="1080"
              alt=""
              fetchPriority="high"
            />
          </div>

          <div className="hero-inner">
            <div className="hero-copy">
              <p className="eyebrow eyebrow-light">Estética avançada em João Pessoa</p>
              <h1>
                Sua beleza,
                <em>respeitando quem você é.</em>
              </h1>
              <p className="hero-lead">
                Ciência, tecnologia e escuta para criar um cuidado individual,
                pensado para o seu rosto, seu corpo e o seu momento.
              </p>
              <div className="hero-actions">
                <a
                  className="button button-accent"
                  href={links.hero}
                  target="_blank"
                  rel="noreferrer"
                  data-track="click_whatsapp_hero"
                >
                  Falar no WhatsApp
                  <span aria-hidden="true">↗</span>
                </a>
                <a className="text-link text-link-light" href="#tratamentos">
                  Ver tratamentos <span aria-hidden="true">↓</span>
                </a>
              </div>
              <p className="microcopy">
                Atendimento com horário marcado em Brisamar.
              </p>
            </div>

            <div className="hero-proof" aria-label="Pilares do atendimento">
              <div>
                <strong>Individual</strong>
                <span>Avaliação personalizada</span>
              </div>
              <div>
                <strong>Avançada</strong>
                <span>Tecnologia com propósito</span>
              </div>
              <div>
                <strong>Natural</strong>
                <span>Você em sua melhor versão</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section treatments-section" id="tratamentos">
          <div className="container">
            <div className="section-heading reveal">
              <div>
                <p className="eyebrow">Tratamentos</p>
                <h2>
                  Cuidado que começa com <span>uma boa escuta.</span>
                </h2>
              </div>
              <p>
                Cada protocolo é definido depois de entender suas necessidades.
                A tecnologia entra como ferramenta; sua individualidade,
                sempre como ponto de partida.
              </p>
            </div>

            <div className="treatments-grid">
              {treatments.map((treatment) => (
                <article className="treatment-card reveal" key={treatment.number}>
                  <span className="card-number">{treatment.number}</span>
                  <h3>{treatment.title}</h3>
                  <p>{treatment.description}</p>
                  <ul>
                    {treatment.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <a
                    className="text-link"
                    href={links.tratamentos}
                    target="_blank"
                    rel="noreferrer"
                    data-track="click_whatsapp_tratamentos"
                    data-interest={treatment.interest}
                  >
                    Quero saber mais <span aria-hidden="true">↗</span>
                  </a>
                </article>
              ))}
            </div>

            <div className="section-cta reveal">
              <a
                className="button button-primary"
                href={links.tratamentos}
                target="_blank"
                rel="noreferrer"
                data-track="click_whatsapp_tratamentos"
              >
                Descobrir o melhor cuidado para mim
              </a>
              <p>A avaliação orienta o caminho com segurança e clareza.</p>
            </div>
          </div>
        </section>

        <section className="image-band" id="diferenciais">
          <div className="image-band-overlay" />
          <div className="container image-band-content">
            <div className="section-heading section-heading-light reveal">
              <div>
                <p className="eyebrow eyebrow-light">Por que escolher a clínica</p>
                <h2>
                  Tecnologia que aproxima. <span>Cuidado que acolhe.</span>
                </h2>
              </div>
              <p>
                Uma experiência serena, do primeiro contato ao acompanhamento
                de cada etapa.
              </p>
            </div>

            <div className="differentials-grid">
              {differentials.map((item) => (
                <article className="differential-item reveal" key={item.number}>
                  <span>{item.number}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              ))}
            </div>

            <a
              className="button button-accent reveal"
              href={links.diferenciais}
              target="_blank"
              rel="noreferrer"
              data-track="click_whatsapp_diferenciais"
            >
              Conversar com a equipe
            </a>
          </div>
          <SectionWave fill="#f7f3ec" />
        </section>

        <section className="section results-section" id="resultados">
          <div className="container split-layout">
            <div className="results-media reveal">
              <img
                src="/assets/images/foto-equipamento.png"
                width="354"
                height="469"
                loading="lazy"
                alt="Tecnologia sendo utilizada em um procedimento facial na clínica"
              />
              <div className="results-badge">
                <strong>Tecnologia</strong>
                <span>com propósito</span>
              </div>
            </div>

            <div className="results-copy reveal">
              <p className="eyebrow">Resultados — processo e evolução</p>
              <h2>
                Um plano pensado para <span>a sua realidade.</span>
              </h2>
              <p className="section-lead">
                Buscamos evoluções coerentes com seu objetivo, respeitando o
                tempo do seu corpo e acompanhando cada etapa do cuidado.
              </p>
              <ol className="result-steps">
                <li>
                  <span>01</span>
                  <div>
                    <strong>Avaliação</strong>
                    <p>Escutamos seu objetivo e analisamos suas necessidades.</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <strong>Plano individual</strong>
                    <p>Definimos as tecnologias e os cuidados mais adequados.</p>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <strong>Evolução acompanhada</strong>
                    <p>A equipe orienta e acompanha o processo com você.</p>
                  </div>
                </li>
              </ol>
              <p className="result-note">
                Casos reais e comparativos de evolução são apresentados pela
                equipe mediante autorização. Os resultados variam conforme cada
                pessoa.
              </p>
              <a
                className="button button-primary"
                href={links.resultados}
                target="_blank"
                rel="noreferrer"
                data-track="click_whatsapp_resultados"
              >
                Quero avaliar meu caso
              </a>
            </div>
          </div>
        </section>

        <section className="section about-section" id="thayse-mikaelli">
          <div className="container split-layout split-layout-reverse">
            <div className="about-copy reveal">
              <p className="eyebrow">Quem cuida de você</p>
              <h2>
                Dra. <span>Thayse Mikaelli</span>
              </h2>
              <p className="role-line">Estética avançada em João Pessoa</p>
              <p>
                À frente da clínica, Dra. Thayse constrói uma forma de cuidar
                que une conhecimento, tecnologia e presença. Cada atendimento
                começa pela escuta — porque nenhum protocolo deve vir antes da
                pessoa.
              </p>
              <p>
                Seu propósito é oferecer caminhos seguros e personalizados para
                quem deseja cuidar do rosto e do corpo sem abrir mão da própria
                identidade.
              </p>
              <a
                className="text-link"
                href={links.instagram}
                target="_blank"
                rel="noreferrer"
              >
                Conheça a clínica no Instagram <span aria-hidden="true">↗</span>
              </a>
            </div>

            <figure className="about-figure reveal">
              <img
                src="/assets/images/foto-procedimento.png"
                width="349"
                height="466"
                loading="lazy"
                alt="Dra. Thayse Mikaelli realizando um procedimento corporal com equipamento"
              />
              <figcaption>
                <strong>Ciência e humanização</strong>
                <span>em cada escolha de cuidado.</span>
              </figcaption>
            </figure>
          </div>
        </section>

        <section className="section experience-section" id="depoimentos">
          <div className="container experience-layout">
            <div className="experience-feature reveal">
              <span className="quote-mark" aria-hidden="true">
                “
              </span>
              <p className="eyebrow">A experiência de ser cuidada</p>
              <h2>
                Você não recebe <span>um protocolo pronto.</span>
              </h2>
              <p>
                Recebe atenção, explicação clara e um plano alinhado ao que faz
                sentido para você.
              </p>
            </div>

            <div className="experience-side reveal">
              <ol className="experience-points">
                <li>
                  <span>01</span>
                  <div>
                    <strong>Clareza</strong>
                    <p>Você entende cada indicação antes de decidir.</p>
                  </div>
                </li>
                <li>
                  <span>02</span>
                  <div>
                    <strong>Ambiente</strong>
                    <p>Conforto e acolhimento desde a chegada.</p>
                  </div>
                </li>
                <li>
                  <span>03</span>
                  <div>
                    <strong>Presença</strong>
                    <p>Uma equipe disponível para acompanhar seu cuidado.</p>
                  </div>
                </li>
              </ol>
              <a
                className="button button-outline"
                href={links.depoimentos}
                target="_blank"
                rel="noreferrer"
                data-track="click_whatsapp_depoimentos"
              >
                Tirar uma dúvida
              </a>
              <p className="support-copy">Fale com a equipe sem compromisso.</p>
            </div>
          </div>
        </section>

        <section className="schedule-section" id="agendamento">
          <div className="schedule-shape schedule-shape-one" aria-hidden="true" />
          <div className="schedule-shape schedule-shape-two" aria-hidden="true" />
          <div className="container schedule-content">
            <div className="schedule-heading reveal">
              <p className="eyebrow eyebrow-light">Agende sua avaliação</p>
              <h2>
                O primeiro passo é <span>uma conversa.</span>
              </h2>
              <p>
                Conte o que você deseja cuidar. A equipe orienta os próximos
                passos e encontra o melhor horário para você.
              </p>
            </div>

            <div className="schedule-panel reveal">
              <ol>
                <li>
                  <span>01</span>
                  <strong>Chame no WhatsApp</strong>
                </li>
                <li>
                  <span>02</span>
                  <strong>Conte seu objetivo</strong>
                </li>
                <li>
                  <span>03</span>
                  <strong>Escolha seu horário</strong>
                </li>
              </ol>
              <a
                className="button button-accent button-wide"
                href={links.agendamento}
                target="_blank"
                rel="noreferrer"
                data-track="click_whatsapp_agendamento"
              >
                Quero agendar minha avaliação
              </a>
              <p className="microcopy microcopy-light">
                Resposta durante o horário de atendimento.
              </p>
            </div>
          </div>
          <SectionWave fill="#ffffff" />
        </section>

        <section className="section contact-section" id="contato">
          <div className="container contact-layout">
            <div className="contact-copy reveal">
              <p className="eyebrow">Onde estamos</p>
              <h2>
                Sua clínica em <span>João Pessoa.</span>
              </h2>

              <div className="contact-details">
                <div>
                  <span>Endereço</span>
                  <address>
                    R. Cassimiro de Abreu, 56
                    <br />
                    Techne Mall Brisamar — Brisamar
                    <br />
                    João Pessoa/PB — CEP 58033-330
                  </address>
                </div>
                <div>
                  <span>Horários</span>
                  <p>Segunda a sexta · 09h às 18h</p>
                  <p>Sábado · 09h às 13h</p>
                  <p>Domingo · Fechado</p>
                </div>
              </div>

              <div className="contact-actions">
                <a
                  className="button button-primary"
                  href={links.contato}
                  target="_blank"
                  rel="noreferrer"
                  data-track="click_whatsapp_contato"
                >
                  Agendar pelo WhatsApp
                </a>
                <a
                  className="text-link"
                  href={links.map}
                  target="_blank"
                  rel="noreferrer"
                >
                  Como chegar <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>

            <div className="map-shell reveal">
              <iframe
                title="Localização da Clínica de Estética Thayse Mikaelli"
                src={`https://www.google.com/maps?q=${encodeURIComponent(
                  address,
                )}&output=embed`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="map-card">
                <strong>Atendimento presencial</strong>
                <span>Agende antes de vir.</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-grid">
          <div>
            <a className="brand brand-light" href="#inicio">
              <span className="brand-mark" aria-hidden="true">
                TM
              </span>
              <span className="brand-copy">
                <strong>Thayse Mikaelli</strong>
                <span>Estética avançada</span>
              </span>
            </a>
            <p>
              Ciência, tecnologia e escuta para cuidar da sua beleza com
              naturalidade.
            </p>
          </div>

          <div>
            <h3>Navegue</h3>
            <a href="#tratamentos">Tratamentos</a>
            <a href="#diferenciais">Diferenciais</a>
            <a href="#thayse-mikaelli">Quem cuida</a>
            <a href="#contato">Contato</a>
          </div>

          <div>
            <h3>Fale com a clínica</h3>
            <a href={links.instagram} target="_blank" rel="noreferrer">
              {instagramHandle}
            </a>
            <a href={links.phone}>{phone}</a>
            <a href={links.map} target="_blank" rel="noreferrer">
              João Pessoa/PB
            </a>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>© {new Date().getFullYear()} {clinicName}.</span>
          <span>Atendimento com agendamento.</span>
        </div>
      </footer>

      <a
        className="whatsapp-float"
        href={links.agendamento}
        target="_blank"
        rel="noreferrer"
        aria-label="Agendar avaliação pelo WhatsApp"
        data-track="click_whatsapp_agendamento"
      >
        <span aria-hidden="true">W</span>
        Agendar
      </a>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: `
            (() => {
              const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
              const revealItems = document.querySelectorAll('.reveal');

              if (reducedMotion || !('IntersectionObserver' in window)) {
                revealItems.forEach((item) => item.classList.add('is-visible'));
              } else {
                const observer = new IntersectionObserver((entries) => {
                  entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                      entry.target.classList.add('is-visible');
                      observer.unobserve(entry.target);
                    }
                  });
                }, { threshold: 0.12, rootMargin: '0px 0px -40px' });
                revealItems.forEach((item) => observer.observe(item));
              }

              document.addEventListener('click', (event) => {
                const target = event.target instanceof Element
                  ? event.target.closest('[data-track]')
                  : null;
                if (!target) return;
                window.dataLayer = window.dataLayer || [];
                window.dataLayer.push({
                  event: target.getAttribute('data-track'),
                  tratamento_interesse: target.getAttribute('data-interest') || undefined
                });
              });
            })();
          `,
        }}
      />
    </>
  );
}
