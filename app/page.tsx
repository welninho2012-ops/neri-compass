'use client';
import {useState,useEffect} from 'react';
import {lessons} from './lessons';
const topics=[
['CRM','Gestão de relacionamento com clientes','Fundamentos'],
['Salesforce','Plataforma e organização (Org)','Fundamentos'],
['Objetos, registros e campos','Objects, records, fields','Modelo de dados'],
['Relacionamentos','Lookup e master-detail','Modelo de dados'],
['Accounts e Contacts','Contas e contatos','Negócios'],
['Leads e Opportunities','Prospecção e oportunidades','Negócios'],
['Reports e Dashboards','Relatórios e painéis','Analytics'],
['Segurança e permissões','Profiles, permission sets, sharing','Segurança'],
['Flow','Automação declarativa','Automação'],
['Platform Foundations','Certificação inicial','Certificações']];
const related:Record<number,number[]>={0:[1,4,5],1:[0,2,7,8],2:[1,3,4],3:[2,4],4:[2,3,5],5:[0,4,6],6:[5,2],7:[1,2],8:[1,2],9:[0,1,2]};
const normalize=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
export default function Home(){
const [q,Q]=useState('');const [cat,C]=useState('Todos');const [selected,S]=useState<number|null>(null);
const [answer,A]=useState<number|null>(null);const [done,D]=useState<number[]>([]);
useEffect(()=>{try{const v=JSON.parse(localStorage.getItem('welderai-progress')||'[]');if(Array.isArray(v))D(v.filter(x=>Number.isInteger(x)&&x>=0&&Object.prototype.hasOwnProperty.call(lessons,x)));}catch{}},[]);
useEffect(()=>{A(null)},[selected]);
const lesson=selected===null?undefined:lessons[selected];
function choose(i:number){A(i);if(lesson&&selected!==null&&i===lesson.answer){const next=[...new Set([...done,selected])];D(next);try{localStorage.setItem('welderai-progress',JSON.stringify(next))}catch{}}}
const filtered=topics.map((t,i)=>({t,i})).filter(({t})=>(cat==='Todos'||t[2]===cat)&&normalize(t.join(' ')).includes(normalize(q)));
return <><header><a href="./" className="brand">Welder<span>AI</span></a><small>Salesforce • Aprendizado guiado</small></header><main><section className="hero"><p className="eyebrow">CONHECIMENTO CONECTADO</p><h1>A inteligência que guia seu aprendizado.</h1><p>Explore Salesforce no seu ritmo. Descubra conceitos e encontre seu próximo passo.</p><label htmlFor="search">O que você quer aprender?</label><input id="search" value={q} onChange={e=>{Q(e.target.value);S(null)}} placeholder="Ex.: Flow, CRM, oportunidades..."/><button onClick={()=>{Q('');C('Todos');S(0)}}>Começar do zero →</button></section><p className="notice">Prévia em desenvolvimento • Conteúdo educacional em revisão. Recomendações por regras, sem IA generativa.</p><nav aria-label="Categorias">{['Todos',...new Set(topics.map(t=>t[2]))].map(c=><button key={c} aria-pressed={cat===c} onClick={()=>{C(c);S(null)}}>{c}</button>)}</nav><section className="detail" aria-label="Mapa de conhecimento"><h2>Mapa de conhecimento</h2><p>Escolha um conceito para explorar suas conexões.</p><div className="grid">{[0,1,2,3,4,5,6,7,8,9].map(i=><button className="topic" key={i} onClick={()=>{S(i);Q('');C('Todos')}}><strong>{topics[i][0]}</strong><span>{lessons[i]?'Aula disponível':'Em preparação'}</span></button>)}</div></section><h2>Explore o conhecimento</h2><p>Meu progresso: {done.length} de {Object.keys(lessons).length} aulas iniciais concluídas neste navegador.</p><button onClick={()=>{D([]);try{localStorage.removeItem('welderai-progress')}catch{}}}>Limpar progresso</button><div className="grid">{filtered.map(({t,i})=><button className="topic" key={i} onClick={()=>S(i)}><small>{t[2]}</small><strong>{t[0]}</strong><span>{t[1]}</span></button>)}</div>{!filtered.length&&<p>Nenhum conceito encontrado.</p>}{selected!==null&&<section className="detail" aria-live="polite"><h2>{topics[selected][0]}</h2><p>{topics[selected][1]}</p>{lesson?<><p><small>Prévia educacional — revisão editorial pendente</small></p><h3>Entenda o conceito</h3><p>{lesson.body}</p><h3>Exemplo fictício</h3><p>{lesson.example}</p><h3>Teste seu conhecimento</h3><p>{lesson.question}</p><div>{lesson.options.map((option,i)=><button key={i} aria-pressed={answer===i} onClick={()=>choose(i)}>{option}</button>)}</div>{answer!==null&&<p role="status">{answer===lesson.answer?'Resposta correta! '+lesson.feedback:'Tente novamente.'}</p>}<a href={lesson.source} target="_blank" rel="noreferrer">Referência oficial Trailhead</a></>:<><p>A aula completa está em revisão editorial.</p><a href="https://trailhead.salesforce.com/" target="_blank" rel="noreferrer">Explorar documentação oficial</a></>}<h3>Conceitos relacionados</h3><div>{(related[selected]||[]).map(i=><button key={i} onClick={()=>S(i)}>{topics[i][0]} →</button>)}</div><div><button onClick={()=>S((selected+1)%topics.length)}>Próximo conceito →</button><button onClick={()=>S(null)}>Fechar</button></div></section>}</main><footer>WelderAI • By Welder Neri • Projeto independente, sem vínculo oficial com Salesforce.</footer></>}
