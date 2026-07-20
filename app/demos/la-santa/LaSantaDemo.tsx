"use client";

/* eslint-disable @next/next/no-img-element -- vinext local preview has no Cloudflare Images binding */

import { FormEvent, useState } from "react";
import {
  events,
  gallery,
  highlights,
  LA_SANTA_WHATSAPP,
  menu,
  navigation,
  units,
} from "./content";
import styles from "./la-santa.module.css";

const logo = "/images/la-santa/logo-la-santa-cafe-bistro.png";
const mediatrixInstagram = "https://www.instagram.com/mediatrixtech/";
const mediatrixWhatsApp =
  "https://wa.me/5555999357388?text=Ol%C3%A1%2C%20vim%20pela%20demonstra%C3%A7%C3%A3o%20da%20La%20Santa%20e%20quero%20comprar%20este%20site.";
const laSantaHeaderMessage = "Olá! Gostaria de receber informações sobre a La Santa.";

function createLaSantaWhatsAppUrl(message: string) {
  return `https://wa.me/${LA_SANTA_WHATSAPP}?text=${encodeURIComponent(message)}`;
}

function MapPinIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
      <circle cx="12" cy="10" r="2.5" />
    </svg>
  );
}

function NavigationIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="m3 11 18-8-8 18-2.2-7.8L3 11Z" />
    </svg>
  );
}

function MessageIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M21 11.5a8.4 8.4 0 0 1-9 8.5 9.3 9.3 0 0 1-4-.9L3 21l1.8-4.6A8.4 8.4 0 1 1 21 11.5Z" />
      <path d="M8.5 9.2c.7 2.6 2.2 4.1 4.8 4.8" />
    </svg>
  );
}

function MediatrixMark({ compact = false }: { compact?: boolean }) {
  return (
    <span
      className={`${styles.mediatrixMark} ${compact ? styles.mediatrixMarkCompact : ""}`}
      aria-label="Mediatrix Tech"
    >
      <img
        src="/images/mediatrix-tech-logo.png"
        alt=""
        width="720"
        height="720"
        loading={compact ? "lazy" : "eager"}
        decoding="async"
      />
    </span>
  );
}

export function LaSantaDemo() {
  const categories = Object.keys(menu) as Array<keyof typeof menu>;
  const [activeCategory, setActiveCategory] = useState<keyof typeof menu>("Cafés");
  const [menuOpen, setMenuOpen] = useState(false);
  const [sent, setSent] = useState(false);

  function submitDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }

  return (
    <main className={`${styles.site} ${menuOpen ? styles.menuIsOpen : ""}`}>
      <div className={styles.demoBar}>
        <span>Projeto demonstrativo criado por <strong>Mediatrix Tech</strong></span>
        <a href={mediatrixWhatsApp} target="_blank" rel="noreferrer">
          Comprar este site · +55 55 99935-7388
        </a>
      </div>

      <header className={styles.header}>
        <div className={styles.headerBrands}>
          <a className={styles.logoLink} href="#inicio" aria-label="La Santa — início">
            <img src={logo} alt="La Santa Café e Bistrô" width="634" height="678" />
          </a>
          <a
            className={styles.headerMediatrix}
            href={mediatrixWhatsApp}
            target="_blank"
            rel="noreferrer"
            aria-label="Projeto criado pela Mediatrix Tech"
          >
            <span className={styles.headerByline}>Projeto por</span>
            <MediatrixMark />
          </a>
        </div>

        <button
          className={`${styles.menuButton} ${menuOpen ? styles.menuButtonOpen : ""}`}
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <small>{menuOpen ? "Fechar" : "Menu"}</small>
          <span />
          <span />
        </button>

        <nav className={`${styles.nav} ${menuOpen ? styles.navOpen : ""}`} aria-label="Navegação principal">
          {navigation.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a
            className={styles.laSantaNavContact}
            href={createLaSantaWhatsAppUrl(laSantaHeaderMessage)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Falar com a La Santa pelo WhatsApp (nova aba)"
            onClick={() => setMenuOpen(false)}
          >
            WhatsApp La Santa
          </a>
          <a
            className={styles.navCta}
            href={mediatrixWhatsApp}
            target="_blank"
            rel="noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            <span>WhatsApp Mediatrix</span>
            <strong>+55 55 99935-7388</strong>
          </a>
        </nav>
      </header>

      <section className={styles.hero} id="inicio">
        <div className={styles.heroPhoto}>
          <img src="/images/la-santa/cafe-interior.jpg" alt="Ambiente de cafeteria com mesa, cafeteira e plantas" width="1800" height="1200" fetchPriority="high" />
          <MediatrixMark compact />
          <span className={styles.photoNote}>Imagem ilustrativa</span>
        </div>
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>Café · afeto · encontros</p>
          <img className={styles.heroLogo} src={logo} alt="La Santa Café e Bistrô" width="634" height="678" />
          <h1>Sabores que transformam momentos em boas lembranças.</h1>
          <p className={styles.lead}>Cafés, receitas especiais e um ambiente acolhedor para encontros, celebrações e pequenas pausas que fazem bem.</p>
          <div className={styles.actions}>
            <a className={styles.primaryButton} href="#cardapio">Conhecer o cardápio <span aria-hidden="true">↗</span></a>
            <a className={styles.textLink} href="#contato">Falar com a La Santa <span aria-hidden="true">→</span></a>
          </div>
          <div className={styles.heroDetail} aria-hidden="true"><span>Desde o primeiro aroma</span><i /></div>
        </div>
      </section>

      <section className={styles.manifesto} aria-label="Apresentação">
        <p>Mais do que uma cafeteria</p>
        <h2>Um convite para <em>saborear o tempo.</em></h2>
      </section>

      <section className={styles.section} aria-labelledby="diferenciais-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Tudo para receber bem</p>
          <h2 id="diferenciais-title">Pequenos detalhes.<br />Grandes momentos.</h2>
          <p>Uma experiência pensada do primeiro café à última conversa.</p>
        </div>
        <div className={styles.highlightGrid}>
          {highlights.map((item, index) => (
            <article className={styles.highlightCard} key={item.title} style={{ animationDelay: `${index * 70}ms` }}>
              <span className={styles.icon} aria-hidden="true">{item.icon}</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className={`${styles.section} ${styles.menuSection}`} id="cardapio" aria-labelledby="menu-title">
        <div className={styles.menuIntro}>
          <p className={styles.eyebrow}>Uma pausa do seu jeito</p>
          <h2 id="menu-title">Do café ao bistrô</h2>
          <p>Seleção visual com produtos e valores meramente ilustrativos.</p>
          <div className={styles.brandedImage}>
            <img src="/images/la-santa/cafe-especial.jpg" alt="Pessoas brindando com cafés especiais" width="1400" height="933" loading="lazy" decoding="async" />
            <MediatrixMark compact />
          </div>
          <small>Imagem ilustrativa</small>
        </div>
        <div className={styles.menuPanel}>
          <div className={styles.tabs} role="tablist" aria-label="Categorias do cardápio">
            {categories.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={activeCategory === category ? styles.activeTab : ""}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>
          <div className={styles.menuItems} role="tabpanel">
            {menu[activeCategory].map((item) => (
              <article key={item.name}>
                <div><h3>{item.name}</h3><p>{item.detail}</p></div>
                <span>{item.price}<small>exemplo</small></span>
              </article>
            ))}
          </div>
          <p className={styles.disclaimer}>Cardápio, disponibilidade e preços são exemplos para apresentação. Confirmar com a empresa.</p>
        </div>
      </section>

      <section className={`${styles.section} ${styles.unitsSection}`} id="unidades" aria-labelledby="units-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Perto de você</p>
          <h2 id="units-title">Nossas Unidades</h2>
          <p>Escolha a unidade mais próxima e trace a sua rota.</p>
        </div>
        <div className={styles.unitGrid}>
          {units.map((unit, index) => (
            <article className={styles.unitCard} key={unit.name}>
              <div className={styles.unitContent}>
                <div className={styles.unitNumber} aria-hidden="true">0{index + 1}</div>
                <p className={styles.eyebrow}>Santa Maria · RS</p>
                <h3>{unit.name}</h3>
                <address>
                  <MapPinIcon />
                  <span>{unit.address.map((line) => <span key={line}>{line}</span>)}</span>
                </address>
              </div>
              <iframe
                className={styles.unitMap}
                src={unit.mapUrl}
                title={`Mapa da ${unit.name}`}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                allowFullScreen
              />
              <div className={styles.unitActions}>
                <a
                  className={styles.unitNavButton}
                  href={unit.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir localização da ${unit.name} no Google Maps (nova aba)`}
                >
                  <MapPinIcon />
                  Abrir no Google Maps
                </a>
                <a
                  className={styles.unitNavButton}
                  href={unit.wazeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Abrir rota para a ${unit.name} no Waze (nova aba)`}
                >
                  <NavigationIcon />
                  Abrir no Waze
                </a>
                <a
                  className={styles.unitContactButton}
                  href={createLaSantaWhatsAppUrl(unit.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Falar com a ${unit.name} pelo WhatsApp (nova aba)`}
                >
                  <MessageIcon />
                  Falar com a La Santa
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.eventsSection} id="eventos" aria-labelledby="events-title">
        <div className={styles.eventsImage}>
          <img src="/images/la-santa/doces.jpg" alt="Sobremesa especial de chocolate com sorvete" width="1400" height="2100" loading="lazy" decoding="async" />
          <MediatrixMark compact />
          <span className={styles.photoNote}>Imagem ilustrativa</span>
        </div>
        <div className={styles.eventsCopy}>
          <p className={styles.eyebrow}>Celebre com sabor</p>
          <h2 id="events-title">A La Santa também vai até o seu momento.</h2>
          <p>Para comemorar, reunir a equipe ou surpreender alguém, uma seleção sob medida pode deixar tudo ainda mais especial.</p>
          <div className={styles.eventList}>
            {events.map((item, index) => (
              <article key={item.title}><span>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div></article>
            ))}
          </div>
          <a className={styles.primaryButton} href="#contato">Solicitar orçamento <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className={`${styles.section} ${styles.gallerySection}`} id="galeria" aria-labelledby="gallery-title">
        <div className={styles.sectionHeading}>
          <p className={styles.eyebrow}>Atmosfera La Santa</p>
          <h2 id="gallery-title">Feito para sentir</h2>
          <p>Imagens provisórias para representar a direção visual da experiência.</p>
        </div>
        <div className={styles.galleryGrid}>
          {gallery.map((item, index) => (
            <figure key={item.src} className={styles[`gallery${index + 1}`]}>
              <img src={item.src} alt={item.alt} loading="lazy" decoding="async" />
              <MediatrixMark compact />
              <figcaption>{item.label}<small>Imagem ilustrativa</small></figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className={styles.reviews} aria-labelledby="reviews-title">
        <div>
          <p className={styles.eyebrow}>Quem vive, recomenda</p>
          <h2 id="reviews-title">Boas experiências merecem ser compartilhadas.</h2>
        </div>
        <article>
          <div className={styles.stars} aria-hidden="true">★★★★★</div>
          <blockquote>“Espaço reservado para avaliações reais dos clientes.”</blockquote>
          <p>Avaliações verificadas poderão ser exibidas aqui após autorização.</p>
          <span>Google</span>
        </article>
      </section>

      <section className={styles.contact} id="contato" aria-labelledby="contact-title">
        <div className={styles.contactCopy}>
          <p className={styles.eyebrow}>Vamos conversar?</p>
          <h2 id="contact-title">Seu próximo momento começa aqui.</h2>
          <p>Use este espaço para tirar dúvidas, planejar uma encomenda ou solicitar um orçamento.</p>
          <dl>
            <div><dt>WhatsApp</dt><dd>Número a confirmar</dd></div>
            <div><dt>Instagram</dt><dd>Perfil oficial a confirmar</dd></div>
            <div><dt>Atendimento</dt><dd>Horários a confirmar</dd></div>
          </dl>
        </div>
        <form className={styles.form} onSubmit={submitDemo}>
          <div><label htmlFor="name">Nome</label><input id="name" name="name" placeholder="Como podemos chamar você?" required /></div>
          <div><label htmlFor="phone">Telefone</label><input id="phone" name="phone" type="tel" placeholder="(55) 00000-0000" required /></div>
          <div><label htmlFor="subject">Assunto</label><input id="subject" name="subject" placeholder="Encomenda, evento ou dúvida" required /></div>
          <div><label htmlFor="message">Mensagem</label><textarea id="message" name="message" rows={4} placeholder="Conte um pouco do que você precisa" required /></div>
          <button className={styles.primaryButton} type="submit">Enviar mensagem <span aria-hidden="true">→</span></button>
          <p className={styles.formNote} aria-live="polite">{sent ? "Demonstração concluída — o formulário real será conectado após aprovação." : "Formulário demonstrativo. Nenhuma informação será enviada."}</p>
        </form>
      </section>

      <section className={styles.proposal} id="proposta" aria-labelledby="proposal-title">
        <div className={styles.mediatrixIdentity}>
          <MediatrixMark />
          <span>Estratégia · Design · Tecnologia</span>
        </div>
        <div>
          <p className={styles.eyebrow}>Um projeto da Mediatrix Tech</p>
          <h2 id="proposal-title">Gostou deste projeto? Ele pode ser seu.</h2>
          <p>A Mediatrix Tech transforma esta demonstração em um site oficial, pronto para apresentar a marca, divulgar o cardápio, promover as unidades e converter visitas em novos clientes.</p>
          <div className={styles.actions}>
            <a className={styles.buySiteButton} href={mediatrixWhatsApp} target="_blank" rel="noreferrer">
              Comprar este site no WhatsApp <span aria-hidden="true">↗</span>
            </a>
            <a className={styles.lightLink} href="tel:+5555999357388">+55 55 99935-7388 <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerMain}>
          <img src={logo} alt="La Santa Café e Bistrô" width="634" height="678" loading="lazy" decoding="async" />
          <p>Café, afeto e encontros especiais em Santa Maria.</p>
          <nav aria-label="Links do rodapé">
            {navigation.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className={styles.socials}>
            <a href={mediatrixInstagram} target="_blank" rel="noreferrer">Instagram Mediatrix</a>
            <a href={mediatrixWhatsApp} target="_blank" rel="noreferrer">Mediatrix Tech</a>
          </div>
        </div>
        <div className={styles.footerNote}>
          <p>Demonstração visual desenvolvida pela Mediatrix Tech. Conteúdos, imagens e informações comerciais estão sujeitos à confirmação da La Santa Café e Bistrô.</p>
          <a href="#inicio">Voltar ao topo ↑</a>
        </div>
      </footer>

      <a
        className={styles.floatingWhatsApp}
        href={mediatrixWhatsApp}
        target="_blank"
        rel="noreferrer"
        aria-label="Comprar este site pelo WhatsApp da Mediatrix Tech"
      >
        <span aria-hidden="true">↗</span>
        <strong>Comprar este site</strong>
        <small>WhatsApp Mediatrix</small>
      </a>
    </main>
  );
}
