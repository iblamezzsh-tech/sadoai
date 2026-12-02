import Link from 'next/link'
import { ArrowUpRight, ArrowRight } from 'lucide-react'
import { modules } from '@/lib/ecosystem'
export function EcosystemIndex() {
  return <section className="shell sado-ecosystem" id="ekotizim">
    <div className="sado-section-lead"><div><span className="sado-kicker">SADO / EKOTIZIM</span><h2>Beshta yo‘nalish.<br/>Bitta maqsad.</h2></div><p>Muloqotdan ta’limgacha — har bir insonning jamiyatda mustaqil ishtirok etishi uchun imkoniyatlar.</p></div>
    <div className="sado-module-list">{modules.map(({slug,name,number,icon:Icon,color,description,status})=><Link key={slug} href={'/ekotizim/'+slug} className={'sado-module-row '+color}><span className="sado-number">{number}</span><span className="sado-module-icon"><Icon size={27} strokeWidth={1.6}/></span><h3>Sado {name}</h3><p>{description}</p><span className="sado-module-status">{status}</span><ArrowUpRight size={22}/></Link>)}</div>
  </section>
}
export function EcosystemDetail({slug}:{slug:string}) {
  const item=modules.find(m=>m.slug===slug)
  if(!item) return null
  const Icon=item.icon
  return <div className="shell sado-detail">
    <nav className="sado-subnav" aria-label="Sado ekotizimi">{modules.map(m=><Link href={'/ekotizim/'+m.slug} key={m.slug} aria-current={m.slug===slug?'page':undefined}>{m.name}</Link>)}</nav>
    <header className={'sado-detail-hero '+item.color}><span className="sado-kicker">SADO / {item.number} / {item.name.toUpperCase()}</span><div className="sado-detail-title"><h1>{item.title}</h1><Icon size={88} strokeWidth={1.15} aria-hidden="true"/></div><p>{item.description}</p></header>
    <div className="sado-detail-grid"><section><span className="sado-kicker">HOZIR FOYDALANISH</span><h2>Bugungi imkoniyatlar</h2><div className="sado-detail-links">{item.links.map(link=><Link key={link.href} href={link.href}>{link.label}<ArrowRight size={20}/></Link>)}</div></section><aside className="sado-status-panel"><span className="sado-kicker">{item.status}</span><h2>Keyingi bosqich</h2><p>{item.next}</p><Link className="text-link" href="/haqida">Loyiha haqida <ArrowRight size={16}/></Link></aside></div>
    <Link className="button secondary" href="/#ekotizim">Barcha yo‘nalishlar</Link>
  </div>
}
