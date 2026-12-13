import { createFileRoute, useHydrated } from '@tanstack/react-router';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, Check, ChevronDown, Clock3, Gift, Heart, LockKeyhole, Mail, Plus, ShieldCheck, Sparkles, Trash2, Users, WandSparkles } from 'lucide-react';
import { Dialog, DialogContent, DialogDescription, DialogTitle } from '@/components/ui/dialog';
import { packages, orderTotal } from '@/lib/order';
import atelier from '@/assets/atelier.webp.asset.json';
import sania from '@/assets/sania.webp.asset.json';
import scrisoarea from '@/assets/scrisoarea.webp.asset.json';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Creează surpriza de Crăciun · Salut de la Moș' },
    { name: 'description', content: 'Alege un mesaj video personalizat de la Moș Crăciun. O surpriză magică, creată pentru copilul tău.' },
    { property: 'og:title', content: 'Un strop de magie, doar pentru copilul tău' },
    { property: 'og:description', content: 'Creează surpriza de Crăciun cu Salut de la Moș.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});
const scenes = [
  { id: 'atelier', title: 'Atelierul Moșului', subtitle: 'La căldura șemineului', image: atelier.url },
  { id: 'sania', title: 'Gata de drum', subtitle: 'O aventură cu sania', image: sania.url },
  { id: 'scrisoarea', title: 'Scrisoarea ta', subtitle: 'Moșul a primit scrisoarea', image: scrisoarea.url },
];
function Index() {
  const hydrated = useHydrated();
  const [name, setName] = useState('');
  const [siblings, setSiblings] = useState<string[]>([]);
  const [scene, setScene] = useState('atelier');
  const [packageId, setPackageId] = useState('standard');
  const [review, setReview] = useState(false);
  const selected = packages.find(p => p.id === packageId) ?? packages[1];
  const chosenScene = scenes.find(s => s.id === scene) ?? scenes[0]!;
  const total = orderTotal(selected.price, siblings.length);
  return <div className="site-page">
    <div className="festive-strip"><Sparkles size={13} /> Puțină magie. O amintire pentru totdeauna. <Sparkles size={13} /></div>
    <header className="site-header"><div className="header-inner">
      <a href="https://salutdelamos.ro" className="brand"><span className="brand-mark">🎅</span><span>Salut de la Moș<span className="brand-note">MAGIA E ÎN DETALII</span></span></a>
      <nav aria-label="Navigare principală"><a href="https://salutdelamos.ro/#pachete">Pachete</a><a href="https://salutdelamos.ro/#cum">Cum funcționează</a><a className="header-help" href="mailto:contact@salutdelamos.ro"><Mail size={16} /> Ai nevoie de ajutor?</a></nav>
    </div></header>
    <main className="order-main">
      <a className="back-link" href="https://salutdelamos.ro"><ArrowLeft size={15} /> Înapoi la magia Crăciunului</a>
      <div className="intro"><div className="eyebrow"><span /> O SURPRIZĂ DIN INIMĂ</div><h1>Un strop de magie,<br className="mobile-break" /> doar pentru <em>{name.trim() || 'copilul tău'}.</em></h1><p>Moșul îi spune numele. Ochii i se luminează. Tu păstrezi amintirea.</p></div>
      <ol className="progress-steps"><li className="active"><span>1</span> Creează surpriza</li><li><span>2</span> Verifică și plătește</li><li><span>3</span> Adaugă magia personală</li></ol>
      <form className="order-layout" onSubmit={e => { e.preventDefault(); setReview(true); }}>
        <div className="form-column">
          <section className="form-card child-card"><div className="section-heading"><span className="section-icon"><Gift size={21} /></span><div><h2>Pentru cine e surpriza?</h2><p>Totul începe cu un nume drag.</p></div><span className="step-label">PASUL 01</span></div>
            <label className="field-label" htmlFor="child-name">Prenumele copilului <span>*</span></label><div className="name-input"><input id="child-name" placeholder="De exemplu, Miriam" autoComplete="off" maxLength={25} required value={name} onChange={e => setName(e.target.value)} /><Heart size={18} /></div>
            <p className="field-hint">Așa îl va striga Moșul în video. Doar prenumele, fără numele de familie.</p>
            {siblings.map((sibling, index) => <div className="sibling-field" key={index}><label htmlFor={`sibling-${index}`}>Prenumele fratelui / surorii <span>+19 lei</span></label><div><input id={`sibling-${index}`} required maxLength={25} placeholder="Prenumele copilului" value={sibling} onChange={e => setSiblings(siblings.map((s, i) => i === index ? e.target.value : s))} /><button type="button" aria-label={`Elimină copilul ${index + 2}`} onClick={() => setSiblings(siblings.filter((_, i) => i !== index))}><Trash2 size={18} /></button></div></div>)}
            {siblings.length < 2 && <button className="add-sibling" type="button" disabled={!hydrated} onClick={() => setSiblings([...siblings, ''])}><span className="add-sibling-icon"><Users size={18} /></span><span>Magia e mai frumoasă împreună<small>Adaugă un frate sau o soră în același video</small></span><span className="sibling-price">+19 lei</span><Plus size={18} /></button>}
          </section>
          <section className="form-card scene-section"><div className="section-heading"><span className="section-icon"><WandSparkles size={21} /></span><div><h2>Unde îl întâlnește pe Moș?</h2><p>Alege decorul poveștii voastre.</p></div><span className="step-label">PASUL 02</span></div>
            <div className="scene-grid" role="radiogroup" aria-label="Decorul poveștii">{scenes.map((s, i) => <label className={`scene-card ${s.id === scene ? 'selected' : ''}`} key={s.id}><input type="radio" name="scene" value={s.id} checked={scene === s.id} onChange={() => setScene(s.id)} /><div className="scene-picture"><img src={s.image} width={720} height={720} alt={s.title} {...(i === 0 ? { fetchPriority: 'high' as const } : {})} /><span className="scene-radio">{s.id === scene && <Check size={12} strokeWidth={3} />}</span>{i === 0 && <span className="scene-badge">Preferatul copiilor</span>}</div><div className="scene-text"><strong>{s.title}</strong><small>{s.subtitle}</small></div></label>)}</div>
            <p className="scene-note"><Sparkles size={14} /> Aceeași magie, într-un decor diferit. Tu alegi povestea.</p>
          </section>
          <section className="form-card package-section" id="pachete"><div className="section-heading"><span className="section-icon"><Sparkles size={21} /></span><div><h2>Câtă magie punem în video?</h2><p>O surpriză mică sau o poveste întreagă.</p></div><span className="step-label">PASUL 03</span></div>
            <div className="package-grid" role="radiogroup" aria-label="Pachet video">{packages.map(p => <label className={`package-card ${p.id === packageId ? 'selected' : ''}`} key={p.id}><input type="radio" name="package" value={p.id} checked={p.id === packageId} onChange={() => setPackageId(p.id)} />{p.id === 'standard' && <span className="popular-label">CEL MAI ALES</span>}<span className="package-name">{p.name}<span className="package-radio">{p.id === packageId && <Check size={11} strokeWidth={3} />}</span></span><small>{p.duration} de bucurie</small><span className="package-price">{p.price}<small> lei</small></span></label>)}</div>
          </section>
          <div className="after-payment"><span className="after-icon"><Heart size={20} /></span><div><strong>Detaliile care fac diferența? Le adaugi după plată.</strong><p>Orașul, fapta bună și pozele copilului. În ritmul tău, în aproximativ un minut.</p></div></div>
        </div>
        <aside className="summary-column"><section className="summary-card"><div className="summary-top"><div className="summary-title"><Gift size={19} /><h2>Surpriza ta de Crăciun</h2></div><span className="summary-subtitle">CREATĂ CU DRAG, DOAR PENTRU VOI</span></div>
          <div className="summary-body"><div className="summary-preview"><img src={chosenScene.image} alt="Decorul ales pentru video" width={64} height={64} /><div><strong>{name.trim() ? `Pentru ${[name, ...siblings].filter(Boolean).join(' și ')}` : 'Pentru copilul tău'}</strong><span>{chosenScene.title} · {selected.duration}</span></div><Sparkles size={17} /></div>
          <div className="included-header"><strong>Pachet {selected.name}</strong><span>Ce primești</span></div><ul className="included-list">{selected.features.map(f => <li key={f}><Check size={16} /><span>{f}</span></li>)}</ul><div className="price-lines"><div><span>Video personalizat · {selected.name}</span><strong>{selected.price} lei</strong></div>{siblings.length > 0 && <div><span>{siblings.length} {siblings.length === 1 ? 'copil în plus' : 'copii în plus'}</span><strong>{siblings.length * 19} lei</strong></div>}</div><div className="total-line"><div><strong>Total</strong><span>Fără costuri ascunse</span></div><strong aria-live="polite">{total}<small> lei</small></strong></div>
          <button className="order-button" type="submit" disabled={!hydrated}>Creează surpriza <ArrowRight size={19} /></button><p className="button-hint"><LockKeyhole size={12} /> Urmează rezumatul, apoi plata securizată</p><div className="payment-methods" aria-label="Metode de plată pe site-ul original"><span className="visa">VISA</span><span className="mastercard">●●</span><span>Apple Pay</span><span>G Pay</span><span>Revolut</span></div><p className="terms-note">Continuând, accepți <a href="https://salutdelamos.ro/termeni" target="_blank" rel="noreferrer">Termenii</a> și <a href="https://salutdelamos.ro/confidentialitate" target="_blank" rel="noreferrer">Politica de confidențialitate</a>.</p>
          </div></section><div className="trust-box"><ShieldCheck size={23} /><div><strong>Bucurie garantată</strong><p>Dacă nu-ți place, refacem video-ul sau îți dăm banii înapoi. <a href="https://salutdelamos.ro/termeni#garantie">Vezi detalii</a></p></div></div><div className="delivery-note"><Clock3 size={17} /><span>Gata în <strong>~15 minute</strong> după personalizare.<br />Livrat pe e-mail, pe o pagină privată.</span></div></aside>
      </form>
      <div className="bottom-reassurance"><span><ShieldCheck size={17} /> Plată sigură prin Stripe</span><span><Mail size={17} /> Livrare direct pe e-mail</span><span><Heart size={17} /> O amintire de neuitat</span></div>
    </main>
    <footer className="site-footer"><div><a className="footer-brand" href="https://salutdelamos.ro">Salut de la Moș <span>✧</span></a><p>Momente magice, pentru fiecare copil.</p></div><span className="footer-copyright">© 2026 Salut de la Moș. Cu drag, de la Polul Nord.</span><a href="mailto:contact@salutdelamos.ro">contact@salutdelamos.ro <ArrowRight size={14} /></a></footer>
    <Dialog open={review} onOpenChange={setReview}><DialogContent className="review-dialog"><span className="review-icon"><Gift size={28} /></span><DialogTitle>O surpriză pentru {name}</DialogTitle><DialogDescription>Verifică alegerile tale înainte de următorul pas.</DialogDescription><div className="review-details"><p><span>Copii</span><strong>{[name, ...siblings].join(', ')}</strong></p><p><span>Decor</span><strong>{chosenScene.title}</strong></p><p><span>Pachet</span><strong>{selected.name} · {selected.duration}</strong></p><p><span>Total</span><strong>{total} lei</strong></p></div><p className="preview-notice">Aceasta este o previzualizare a noului design. Nu se trimite o comandă și nu se efectuează o plată.</p><button type="button" className="order-button" onClick={() => setReview(false)}><ArrowLeft size={17} /> Înapoi la alegerile mele</button></DialogContent></Dialog>
  </div>;
}
