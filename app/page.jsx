"use client";
import { useState, useEffect, useRef } from "react";
import Archive from "./archive";
import Masthead from "./masthead";
export default function Paper() {
  const [paused, setPaused] = useState(true);
  const portrait = useRef(null);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(preference.matches);
    sync();
    preference.addEventListener("change", sync);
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
    <main className={paused ? "paused" : ""} id="capa">
      <header className="plate">
        <Masthead />
        <div className="bulletin"><strong>Exclusivo</strong><b>Magos da<br/>tecnologia</b><div><h3>Da redação</h3>Aracaju · Brasil<br/>Edição de portfólio</div><div><h3>Nesta edição</h3><a href="#projetos">Cinco projetos<span className="link-wand" aria-hidden="true" /></a><br/><a href="#oficina">Ferramentas<span className="link-wand" aria-hidden="true" /></a></div><div><h3>Primeira edição</h3>Nº 001 · Dezembro<br/><button aria-pressed={paused} onClick={()=>setPaused(!paused)}>{paused?"Retomar":"Pausar"} animação</button></div><img src="/images/selo-profeta.svg" alt=""/></div>
      </header>
      <section className="front">
        <h2>O alquimista<br/>do código</h2>
        <div className="splash"><figure><video ref={portrait} autoPlay={!paused} muted loop playsInline controls={paused} preload="auto" aria-label="Retrato animado de William Santana" onPlay={() => setPaused(false)}><source src="/retrato-magico.webm" type="video/webm" /><source src="/retrato-magico.mp4" type="video/mp4" /></video></figure><article><h3>De Aracaju para o mundo do software</h3><strong>☞ Exclusivo</strong><p className="cover-profile">William Santana cria interfaces para a web e desenvolve os serviços por trás delas. Sua trajetória começou no suporte técnico e avançou para o desenvolvimento de APIs, ampliando sua experiência em diagnóstico de falhas, integração de sistemas e serviços em nuvem.</p></article></div>
        <div className="briefs"><article><h3>Da engenharia à prática</h3><p>Graduado em Engenharia de Software, William passou pelo suporte técnico na FIAP e pelo desenvolvimento de APIs na Evertec Brasil.</p></article><article><h3>Destaques</h3><ul><li>★ Interfaces<br/>React, Next.js e TypeScript</li><li>★ Nuvem e APIs<br/>AWS, Java e Python</li><li>★ Entrega de software<br/>Git e Jenkins</li></ul></article><article><h3>Próximo capítulo</h3><p>Explore os projetos e conheça as ferramentas que deram forma a cada aplicação.</p><img src="/images/castle.svg" alt=""/></article></div>
        <nav className="edition-nav"><a href="#projetos">Projetos I</a><a href="#oficina">Ferramentas II</a><a href="#trajetoria">Trajetória III</a><a href="#contato">Contato IV</a></nav>
      </section>
      <section id="projetos">
        <div className="sectionline">
          <small>CADERNO I</small>
          <h2>Arquivo de projetos</h2>
          <span>✦</span>
        </div>
        <Archive />
      </section>
      <section id="oficina"><div className="sectionline"><small>SUPLEMENTO TÉCNICO</small><h2>Oficina do engenheiro</h2></div><div className="history"><article><small>INTERFACES</small><h3>Da tela ao componente</h3><p>React, Next.js e TypeScript sustentam meus projetos de interface. Uso Tailwind CSS para o layout e Framer Motion para dar ritmo às transições.</p></article><article><small>INTEGRAÇÕES</small><h3>Do pedido à resposta</h3><p>Na Evertec, trabalhei com APIs REST em Python e Java. Na AWS, tive contato com Lambda, API Gateway e DynamoDB.</p></article><article><small>OPERAÇÃO</small><h3>Nos bastidores</h3><p>Git acompanhava as mudanças de código, Jenkins executava os pipelines e os logs do CloudWatch ajudavam a investigar falhas.</p></article>
          <article>
            <small>IA E REFATORAÇÃO</small>
            <h3>Da sugestão à revisão</h3>
            <p>Uso ferramentas de IA para explorar soluções, investigar falhas e refatorar código. Reviso as sugestões e verifico se as mudanças preservam o comportamento da aplicação.</p>
          </article>
        </div>
      </section>
      <section id="trajetoria">
        <div className="sectionline">
          <small>CADERNO II</small>
          <h2>Trajetória</h2>
          <span>✦</span>
        </div>
        <div className="history">
          {[
            [
              "NOV · 2025 — FEV · 2026",
              "Evertec Brasil",
              "Desenvolveu APIs REST em Python e Java e teve experiência prática com serviços da AWS, como Lambda, API Gateway, DynamoDB e S3. Usou o CloudWatch para investigar falhas e trabalhou com pipelines de CI/CD no Jenkins.",
            ],
            [
              "SET — NOV · 2025",
              "FIAP",
              "No estágio de TI, fez a triagem de chamados e diagnosticou incidentes em sistemas, softwares e equipamentos usados pelas equipes internas. Documentou procedimentos de suporte, ajudou a identificar problemas recorrentes e orientou um estagiário.",
            ],
            [
              "JUN · 2025",
              "UniCesumar",
              "Concluiu o bacharelado em Engenharia de Software, com formação em algoritmos, estruturas de dados e desenvolvimento web. A graduação deu base para projetar aplicações e organizar o código de forma que ele possa evoluir.",
            ],
          ].map(([date, title, desc]) => (
            <article key={title}>
              <small>{date}</small>
              <h3>{title}</h3>
              <p>{desc}</p>
            </article>
          ))}
        </div>
      </section>
      <footer id="contato">
        <small>CADERNO III · CORRESPONDÊNCIA</small>
        <h2>Cartas à redação</h2>
        <a className="mail" href="mailto:euwilliamsantana@gmail.com">
          euwilliamsantana@gmail.com
        </a>
        <div className="flex justify-center gap-6 mt-4">
          <a href="https://github.com/wwilliamsantana">GitHub</a>
          <a href="https://linkedin.com/in/wwilliamsantana">LinkedIn</a>
          <a href="#capa">Voltar à capa</a>
        </div>
      </footer>
    </main>
  );
}
















