"use client";
import { useState } from "react";

const editions = [
  {name:"Orbit Tasks", slug:"orbit", issue:"Organização", headline:"Tarefas mudam de coluna com um gesto", story:"O quadro Kanban guarda a organização no navegador. Ao reabrir a página, o leitor encontra suas tarefas onde as deixou.", tools:"DnD Kit cuida do arrastar e soltar. React Hook Form organiza os formulários de tarefas.", live:"orbit-tasks-ten",repo:"orbit-tasks"},
  {name:"Aurora E-commerce", slug:"aurora", issue:"Comércio", headline:"Uma vitrine de joias ganha movimento", story:"A Aurora apresenta as peças em uma experiência de compra que combina fotografia e animação.", tools:"OGL traz WebGL à vitrine. Framer Motion anima a interface e Zustand gerencia o estado da aplicação.",live:"aurora-ecommerce-vert",repo:"aurora-ecommerce"},
  {name:"Insight Board",slug:"insight",issue:"Dados",headline:"Os números encontram sua forma",story:"O painel reúne indicadores em gráficos que se adaptam ao espaço da tela.",tools:"Recharts desenha os gráficos. React organiza os componentes e Tailwind CSS define a disposição do painel.",live:"insight-board-theta",repo:"insight-board"},
  {name:"Bella Vista",slug:"bella",issue:"Gastronomia",headline:"O restaurante abre as portas na tela",story:"Fotografias e transições conduzem a leitura da página de apresentação do Bella Vista.",tools:"Next.js estrutura a página. Framer Motion conduz as animações e Tailwind CSS organiza o layout.",live:"bella-vista-restaurant-iota",repo:"bella-vista-restaurant"},
  {name:"FlowSync",slug:"flow",issue:"Software",headline:"Um produto de software em primeira página",story:"Uma apresentação de SaaS organizada em seções reutilizáveis, com foco no caminho até a chamada para ação.",tools:"React e TypeScript estruturam os componentes. Tailwind CSS e Framer Motion dão forma e movimento às seções.",live:"flowsync-livid",repo:"flowsync"}
];

export default function Archive(){
 const [current,select]=useState(editions[0]);
 return <div className="archive"><div className="directory" role="group" aria-label="Escolher matéria">{editions.map((edition,i)=><button key={edition.slug} aria-pressed={current===edition} aria-controls="recorte" onClick={()=>select(edition)}><small>FÓLIO 0{i+1} · {edition.issue}</small><strong>{edition.name}</strong></button>)}</div>
 <article id="recorte" aria-live="polite"><div key={current.slug} className="clipping"><div><small>REPORTAGEM · {current.name.toUpperCase()}</small><h3>{current.headline}</h3><p>{current.story}</p><h4>Ficha de ferramentas</h4><p>{current.tools}</p><div className="flex gap-5"><a className="inklink" href={"https://"+current.live+".vercel.app/"}>Abrir projeto<span className="link-wand" aria-hidden="true" /></a><a className="inklink" href={"https://github.com/wwilliamsantana/"+current.repo}>Ver código<span className="link-wand" aria-hidden="true" /></a></div></div><figure><img src={"/"+current.slug+".png"} alt={"Captura da interface de "+current.name}/><figcaption>Arquivo de William Santana · {current.name}</figcaption></figure></div></article></div>
}
