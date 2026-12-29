import {img} from "@/lib/media";
import type {SectionProps} from "@/lib/cms/types";
type GuideContent={heading:string;intro:string;image:string;alt:string;caption:string;blocks:{heading:string;body:string;href:string}[];faq:{question:string;answer:string}[]};
const guideLinks=[{"href":"/guides/gay-cruise-comparison/","label":"Atlantis vs. VACAYA vs. Brand g vs. Tryst: Which Gay Cruise Is Right for You?"},{"href":"/guides/virgin-vs-celebrity-lgbtq/","label":"Virgin Voyages vs. Celebrity Cruises: Which Is Better for LGBTQ+ Travelers?"},{"href":"/guides/virgin-voyages-first-mate/","label":"What Is a Virgin Voyages Gold Tier First Mate Travel Advisor?"},{"href":"/guides/cruise-advisor-cost/","label":"Does Using a Cruise Travel Agent Cost More? Can You Save Money?"}];
export default function CruiseGuide({id,content}:SectionProps){
 const c=content as GuideContent;
 const faqSchema={"@context":"https://schema.org","@type":"FAQPage",mainEntity:c.faq.map(f=>({"@type":"Question",name:f.question,acceptedAnswer:{"@type":"Answer",text:f.answer}}))};
 return <article className="band band--shell" data-cms-id={id}><div className="wrap" style={{maxWidth:880}}>
 <p className="log">Dean On Deck · Cruise Planning Guides</p><h1 className="display h-lg">{c.heading}</h1><p className="lede">{c.intro}</p>
 <figure style={{margin:"24px 0"}}><img src={img(c.image)} alt={c.alt} style={{width:"100%",maxHeight:360,objectFit:"cover",display:"block"}}/><figcaption style={{fontSize:13,marginTop:6}}>{c.caption}</figcaption></figure>
 <div style={{display:"grid",gap:24}}>{c.blocks.map(b=><section key={b.heading} style={{borderTop:"1px solid #d8c9b0",paddingTop:18}}><h2 className="display" style={{fontSize:"1.65rem"}}>{b.heading}</h2><p>{b.body}</p><p><a className="cl-alt" href={b.href}>Explore {b.heading} →</a></p></section>)}</div>
 <h2 className="display" style={{marginTop:30}}>Frequently asked questions</h2>{c.faq.map(f=><details key={f.question} style={{padding:"12px 0",borderBottom:"1px solid #d8c9b0"}}><summary>{f.question}</summary><p>{f.answer}</p></details>)}
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(faqSchema).replace(/</g,"\\u003c")}}/>
 <p style={{marginTop:28}}><a className="btn btn-ink" style={{maxWidth:"100%",whiteSpace:"normal"}} href="/plan/">Ask Dean →</a></p><p><a className="cl-alt" href="https://www.facebook.com/groups/1150517030925451/" target="_blank" rel="noopener noreferrer">Join Pride at Sea &amp; Beyond on Facebook ↗</a></p>
 <nav aria-label="More cruise planning guides" style={{marginTop:30}}><h2 className="display">More cruise planning guides</h2><ul>{guideLinks.filter(g=>g.label!==c.heading).map(g=><li key={g.href} style={{margin:"10px 0"}}><a className="cl-alt" href={g.href}>{g.label}</a></li>)}</ul></nav>
 </div></article>
}