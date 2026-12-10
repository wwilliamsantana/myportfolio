"use client";


import Masthead from "./masthead";
import Archive from "./archive";
export default function Paper() {
  return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const video = portrait.current;
    if (paused) video.pause();
    else video.play().catch(error => {
      if (error.name !== "AbortError") setPaused(true);
    });
  }, [paused]);
  return (
    <main id="capa">
      <header className="plate">
        <Masthead />
        <div className="bulletin"><strong>Exclusivo</strong><b>Magos da<br/>tecnologia</b><div><h3>Da redação</h3>Aracaju · Brasil<br/>Edição de portfólio</div><div><h3>Nesta edição</h3>Portfolio</div><div><h3>Primeira edição</h3>Nº 001 · Dezembro</div><img src="/images/selo-profeta.svg" alt=""/></div>
      </header>
      <section className="front">
        <h2>O alquimista<br/>do código</h2>
        <div className="splash"><figure><img src="/cover-portrait.webp" alt="Retrato de William Santana" /></figure><article><h3>De Aracaju para o mundo do software</h3><strong>☞ Exclusivo</strong><p className="cover-profile">William Santana cria interfaces para a web e desenvolve os serviços por trás delas. Sua trajetória começou no suporte técnico e avançou para o desenvolvimento de APIs, ampliando sua experiência em diagnóstico de falhas, integração de sistemas e serviços em nuvem.</p></article></div>
        <div className="briefs"><article><h3>Da engenharia à prática</h3><p>Graduado em Engenharia de Software, William passou pelo suporte técnico na FIAP e pelo desenvolvimento de APIs na Evertec Brasil.</p></article><article><h3>Destaques</h3><ul><li>★ Interfaces<br/>React, Next.js e TypeScript</li><li>★ Nuvem e APIs<br/>AWS, Java e Python</li><li>★ Entrega de software<br/>Git e Jenkins</li></ul></article><article><h3>Próximo capítulo</h3><p>Explore os projetos e conheça as ferramentas que deram forma a cada aplicação.</p><img src="/castle.webp" alt=""/></article></div>
      </section>
      <section id="projetos">
        <div className="sectionline">
          <small>CADERNO I</small>
          <h2>Arquivo de projetos</h2>
          <span>✦</span>
        </div>
        <Archive />
      </section>
    </main>
  );
}
















