/* global React, AB */
import { T, LANG } from "./i18n/home.jsx";
import { ROUTES, svcRoute, caseRoute } from "./i18n/routes.mjs";
const { useState: useState2, useRef: useRef2, useEffect: useEffect2 } = React;

/* -------------------- Process -------------------- */

const PROCESS = T.process.steps.map((p, i) => ({ code: '0' + (i + 1), ...p }));

function Process(){
  return (
    <section id="processo" style={{overflow:'hidden'}}>
      <div className="wrap">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'flex-end', gap:32, flexWrap:'wrap', marginBottom:48}}>
          <div style={{maxWidth:680}}>
            <div className="eyebrow"><span className="dot pulse-live" style={{'--dot-color': '#EC4899'}}/>{T.process.eyebrow}</div>
            <h2 className="display" style={{fontSize:'clamp(40px, 5vw, 64px)', marginTop:18}}>
              {T.process.title}
            </h2>
            <p className="muted" style={{fontSize:18, maxWidth:560, marginTop:18}}>
              {T.process.sub}
            </p>
          </div>
        </div>

        <div className="reveal-stagger" style={{position:'relative', display:'grid', gridTemplateColumns:'repeat(5, 1fr)', gap: 16}} id="processGrid">
          {PROCESS.map((p, i) => (
            <div key={p.code} className="card" style={{padding:'24px 22px 26px', position:'relative'}}>
              <div className="display" style={{fontSize:48, color:'var(--accent)', lineHeight:1}}>{p.code}</div>
              <div style={{fontWeight:600, fontSize:18, marginTop:18, fontFamily:'var(--font-display)'}}>{p.t}</div>
              <div className="muted" style={{fontSize:14, marginTop:8, lineHeight:1.55}}>{p.d}</div>
              <div style={{marginTop:18, paddingTop:14, borderTop:'1px solid var(--line)'}}>
                <span className="mono" style={{fontSize:11, color:'var(--ink-3)', letterSpacing:'.06em'}}>⏱ {p.dur}</span>
              </div>
              {i < PROCESS.length - 1 && (
                <div className="proc-arrow" aria-hidden="true" style={{
                  position:'absolute', top:'50%', right:-14, transform:'translateY(-50%)',
                  color:'var(--accent)', fontFamily:'var(--font-mono)', fontSize:18, fontWeight:600,
                  zIndex:1, background:'var(--bg)', padding:'2px 4px',
                }}>→</div>
              )}
            </div>
          ))}
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 980px){
          #processGrid{ grid-template-columns: repeat(2, 1fr) !important; }
          .proc-arrow{ display: none; }
        }
        @media (max-width: 540px){
          #processGrid{ grid-template-columns: 1fr !important; }
        }
      ` }} />
    </section>
  );
}

/* -------------------- Clients (counters) -------------------- */

const CLIENT_LOGOS = [
  { name: 'Divina Argila', url: 'https://divinaargila.com.br/', caseSlug: 'divina-argila' },
  { name: 'Bouwman',       url: 'https://bouwman.com.br/' },
  { name: 'Oglee',         url: 'https://oglee.com.br/' },
  { name: 'Nyl',           url: 'https://www.nylhairdesign.com.br/' },
  { name: 'Aline Nail',   url: 'https://www.instagram.com/alinebukowski.naildesigner/' },
  { name: 'StarTrade',    url: 'https://startrade.com.br/' },
  { name: 'CargOn', url: 'https://cargon.com.br/', caseSlug: 'cargon' },
  { name: 'Malisky Posto de Molas', caseSlug: 'malisky' },
  { name: 'Myelo Pet', url: 'https://myelo.com.br/', caseSlug: 'myelo' },
];


function Clients(){
  const ref = useRef2(null);

  return (
    <section id="clientes" ref={ref}>
      <div className="wrap">
        <div style={{marginBottom:48}}>
          <div className="eyebrow"><span className="dot pulse-live" style={{'--dot-color': '#3B82F6'}}/>{T.clients.eyebrow}</div>
        </div>

        <div style={{display:'flex', flexWrap:'wrap', gap:'40px 56px', justifyContent:'center', padding:'48px 0', borderBottom:'1px solid var(--line)'}}>
          {CLIENT_LOGOS.map(({ name, url, caseSlug }) => {
            const style = {fontSize:24, letterSpacing:'-0.01em', color:'var(--ink-3)', opacity:.7, textDecoration:'none', transition:'opacity .2s, color .2s'};
            if (caseSlug) return (
              <a key={name} href={caseRoute(caseSlug, LANG)} className="client-logo-link display" style={{...style, display:'inline-flex', alignItems:'baseline', flexWrap:'wrap', justifyContent:'center', textAlign:'center', gap:8}}><span>{name}<span style={{color:'var(--accent)', marginLeft:8}}>·</span></span><span className="mono" style={{fontSize:11, letterSpacing:'.06em', textTransform:'uppercase', color:'var(--accent)', whiteSpace:'nowrap'}}>{T.clients.caseTag} →</span></a>
            );
            return <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="client-logo-link display" style={style}>{name}<span style={{color:'var(--accent)'}}>·</span></a>;
          })}
        </div>

        <div className="client-quotes">
          {CLIENT_LOGOS.filter((c) => c.caseSlug && T.clients.quotes[c.caseSlug]).map(({ name, caseSlug }) => (
            <figure key={caseSlug} className="client-quote">
              <blockquote><p>“{T.clients.quotes[caseSlug]}”</p></blockquote>
              <figcaption>— <cite><a href={caseRoute(caseSlug, LANG)}>{name}</a></cite>, {T.clients.quoteBy}</figcaption>
            </figure>
          ))}
        </div>

      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        .client-logo-link:hover { opacity: 1 !important; color: var(--ink) !important; }
        .client-quotes { display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 32px 48px; padding-top: 48px; }
        .client-quote { margin: 0; padding-left: 20px; border-left: 3px solid var(--accent); }
        .client-quote blockquote { margin: 0; }
        .client-quote blockquote p { margin: 0; font-size: 19px; line-height: 1.5; color: var(--ink); }
        .client-quote figcaption { margin-top: 12px; font-size: 14px; color: var(--ink-2); }
        .client-quote cite { font-style: normal; font-weight: 600; }
        .client-quote cite a { color: var(--ink); text-underline-offset: 3px; }
      ` }} />
    </section>
  );
}


/* -------------------- Contact -------------------- */

// Faixas do orçamento (R$ mil): o valor é o que chega no lead; o texto vem de T.contact.budgetStops.
const BUDGETS = ['<1', '2-5', '6-10', '11-20', '20>'];

// Régua de arrastar. Começa sem valor (value = null) para o lead não chegar com uma
// faixa que a pessoa não escolheu. O <input type="range"> cuida de teclado e leitor
// de tela; o arraste é feito no trilho, para o botão seguir o dedo e encaixar ao soltar.
function BudgetSlider({ value, onChange }){
  const track = useRef2(null);
  const input = useRef2(null);
  const gesture = useRef2(null); // { x, from, moved } enquanto o dedo/mouse está pressionado
  const [drag, setDrag] = useState2(null); // posição livre (0 a 1) durante o arraste
  const last = BUDGETS.length - 1;
  const index = BUDGETS.indexOf(value);
  const empty = index < 0;
  const pos = drag !== null ? drag : Math.max(index, 0) / last;

  function fraction(e){
    const r = track.current.getBoundingClientRect();
    const half = 24; // metade da largura do botão (.budget-knob)
    return Math.min(1, Math.max(0, (e.clientX - r.left - half) / (r.width - half * 2)));
  }
  const pick = f => onChange(BUDGETS[Math.round(f * last)]);

  function onPointerDown(e){
    if (e.button) return;
    gesture.current = { x: e.clientX, from: value, moved: false };
    e.currentTarget.setPointerCapture(e.pointerId);
  }
  function onPointerMove(e){
    const g = gesture.current;
    if (!g || (!g.moved && Math.abs(e.clientX - g.x) < 4)) return;
    g.moved = true;
    const f = fraction(e);
    setDrag(f);
    pick(f);
  }
  function onPointerUp(e){
    if (!gesture.current) return;
    gesture.current = null;
    setDrag(null);
    pick(fraction(e));
    input.current.focus({ preventScroll: true, focusVisible: false });
  }
  // O toque virou rolagem da página: desfaz, a pessoa não quis mexer aqui.
  function onPointerCancel(){
    if (!gesture.current) return;
    onChange(gesture.current.from);
    gesture.current = null;
    setDrag(null);
  }
  // Sem valor, a primeira seta escolhe a primeira faixa (em vez de pular para a segunda).
  function onKeyDown(e){
    if (empty && /^(Arrow|Home)/.test(e.key)) { e.preventDefault(); onChange(BUDGETS[0]); }
  }

  const text = empty ? T.contact.budgetEmpty : T.contact.budgetStops[index];
  return (
    <div className={'budget' + (empty ? ' is-empty' : '') + (drag !== null ? ' is-dragging' : '')} style={{'--p': pos}}>
      <div className="budget-head">
        <span id="budget-label" className="mono muted" style={{fontSize:11, letterSpacing:'.06em', textTransform:'uppercase'}}>{T.contact.budget}</span>
        <span key={index} className="budget-value" aria-hidden="true">{text}</span>
      </div>
      <input type="hidden" name="budget" value={empty ? 'não informado' : value} />
      <div className="budget-track" ref={track} onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp} onPointerCancel={onPointerCancel}>
        <input ref={input} type="range" min={0} max={last} step={1} value={Math.max(index, 0)} aria-labelledby="budget-label" aria-valuetext={empty ? T.contact.budgetNone : text}
          onChange={e => onChange(BUDGETS[e.target.value])} onKeyDown={onKeyDown} />
        <span className="budget-rail"><span className="budget-fill" /></span>
        {BUDGETS.map((b, i) => <span key={b} className={'budget-dot' + (!empty && i / last <= pos ? ' is-on' : '')} style={{'--i': i / last}} />)}
        <span className="budget-knob"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 7l-5 5 5 5M15 7l5 5-5 5" /></svg></span>
      </div>
      <div className="budget-scale mono" aria-hidden="true">
        {T.contact.budgetTicks.map((t, i) => <span key={t} className={i === index ? 'is-on' : ''} style={{'--i': i / last}}>{t}</span>)}
      </div>
    </div>
  );
}

// Cloudflare Turnstile. A chave do site é pública; a secreta fica no Formspark
// (Spam protection > Challenge), que valida o token e recusa o envio sem ele (403).
// Fora do domínio de produção usa a chave de teste da Cloudflare, que sempre aprova.
const TURNSTILE_KEY = '0x4AAAAAAHJynMvR3ReUh1cA';
const TURNSTILE_TEST_KEY = '1x00000000000000000000AA';
const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

let turnstileLoading;
function loadTurnstile(){
  turnstileLoading = turnstileLoading || new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = TURNSTILE_SRC;
    s.async = true;
    s.onload = () => resolve(window.turnstile);
    s.onerror = reject;
    document.head.appendChild(s);
  });
  return turnstileLoading;
}

// O widget injeta no formulário o campo cf-turnstile-response. onToken recebe o token ou null.
function HumanCheck({ onToken, onFail, resetRef }){
  const box = useRef2(null);
  useEffect2(() => {
    let id, api, gone = false;
    // Só baixa o script quando o formulário está chegando na tela.
    const io = new IntersectionObserver(entries => {
      if (!entries.some(e => e.isIntersecting)) return;
      io.disconnect();
      loadTurnstile().then(ts => {
        if (gone) return;
        api = ts;
        const live = /(^|\.)agenciabyte\.com$/.test(window.location.hostname);
        id = ts.render(box.current, {
          sitekey: live ? TURNSTILE_KEY : TURNSTILE_TEST_KEY,
          action: 'contact',
          language: LANG === 'pt' ? 'pt-br' : LANG,
          theme: 'light',
          size: box.current.clientWidth < 300 ? 'compact' : 'flexible',
          callback: onToken,
          'expired-callback': () => onToken(null),
          'error-callback': () => { onToken(null); onFail(); },
        });
        resetRef.current = () => { onToken(null); ts.reset(id); };
      }).catch(onFail);
    }, { rootMargin: '600px' });
    io.observe(box.current);
    return () => { gone = true; io.disconnect(); if (api && id) api.remove(id); };
  }, []);
  return <div ref={box} className="human-check" />;
}

// Confirmação do envio: o círculo se desenha, o ✓ entra e uma onda verde se abre uma vez.
function Received(){
  const box = useRef2(null);
  useEffect2(() => {
    const el = box.current;
    el.focus({ preventScroll: true, focusVisible: false }); // o formulário saiu da tela: leva o leitor de tela para cá
    const { top, bottom } = el.getBoundingClientRect();
    if (top < 90 || bottom > window.innerHeight) {
      const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' });
    }
  }, []);
  return (
    <div ref={box} role="status" tabIndex={-1} className="received">
      <div className="received-mark" aria-hidden="true">
        <span /><span />
        <svg viewBox="0 0 88 88"><circle cx="44" cy="44" r="40" pathLength="1" /><path d="M28 45.5l11 11 21-23" pathLength="1" /></svg>
      </div>
      <div className="display">{T.contact.receivedTitle}</div>
      <p className="muted">{T.contact.receivedText}</p>
    </div>
  );
}

function Contact(){
  const [budget, setBudget] = useState2(null);
  const [status, setStatus] = useState2('idle'); // idle | sending | leaving | sent | error
  const [check, setCheck] = useState2('idle'); // verificação humana: idle | missing | failed
  const token = useRef2(null);
  const resetCheck = useRef2(null);
  const card = useRef2(null);
  const cardHeight = useRef2(320); // o cartão mantém a altura do formulário, para a página não pular
  const sent = status === 'sent';
  const busy = status === 'sending' || status === 'leaving';
  // Fixo por idioma (e não window.location) para o HTML pré-renderizado e o React
  // gerarem o mesmo valor. Só é usado no envio sem JavaScript.
  const redirectUrl = 'https://agenciabyte.com' + ROUTES.home[LANG] + '#contato';

  async function onSubmit(e){
    e.preventDefault();
    if (!token.current) {
      setCheck(c => c === 'failed' ? c : 'missing');
      return;
    }
    setStatus('sending');
    try {
      const res = await fetch(e.currentTarget.action, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(e.currentTarget))),
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      // O formulário some aos poucos (.is-leaving, 350ms) antes de a confirmação entrar.
      cardHeight.current = card.current.offsetHeight;
      setStatus('leaving');
      setTimeout(() => setStatus('sent'), 350);
      if (window.byteTrack) window.byteTrack('contact_form_submitted', { budget: budget || 'não informado', language: LANG });
    } catch (err) {
      setStatus('error');
      // Cada token vale um envio só: pede outro para a nova tentativa.
      if (resetCheck.current) resetCheck.current();
      if (window.byteTrack) window.byteTrack('contact_form_failed', { language: LANG });
    }
  }

  return (
    <section id="contato" className="section-contact" style={{paddingTop: 110, paddingBottom: 110, background:'var(--bg-elev)', borderTop:'1px solid var(--line)'}}>
      <div className="wrap">
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:64, alignItems:'start'}} className="contact-grid">
          <div>
            <div className="eyebrow"><span className="dot pulse-live" style={{'--dot-color': '#10B981'}}/>{T.contact.eyebrow}</div>
            <h2 className="display" style={{fontSize:'clamp(40px, 5vw, 72px)', marginTop:18}}>
              {T.contact.title}
            </h2>
            <div style={{marginTop:36, display:'grid', gap:14}}>
              <a href="mailto:hello@agenciabyte.com" className="ul-link mono" style={{fontSize:18, textDecoration:'none'}}>hello@agenciabyte.com</a>
              <a href="https://wa.me/5542984224363" target="_blank" rel="noopener noreferrer" className="ul-link mono" style={{fontSize:18, textDecoration:'none'}}>+55 (42) 98422-4363</a>
              <a href="https://calendly.com/hello-agenciabyte/30min" target="_blank" rel="noopener noreferrer" className="btn btn-accent" style={{justifySelf:'start', marginTop:8}}>{T.contact.schedule}</a>
            </div>
          </div>

          <div ref={card} className={'card contact-card' + (sent ? ' is-sent' : '')} style={{minHeight: sent ? cardHeight.current : 320, borderColor:'#5DD3A8'}}>
            {sent ? (
              <Received />
            ) : (
              <form action="https://submit-form.com/YVwqwQ14y" method="POST" onSubmit={onSubmit} className={status === 'leaving' ? 'is-leaving' : undefined}>
                <input type="hidden" name="_redirect" value={redirectUrl} />
                <input type="hidden" name="language" value={LANG} />
                <div className="mono" style={{fontSize:11, letterSpacing:'.08em', color:'var(--accent)'}}>{T.contact.brief}</div>
                <div style={{display:'grid', gap:16, marginTop:18}}>
                  <Field label={T.contact.name}>
                    <input name="name" placeholder={T.contact.namePh} required />
                  </Field>
                  <Field label={T.contact.email}>
                    <input name="email" placeholder={T.contact.emailPh} type="email" required />
                  </Field>
                  <Field label={T.contact.whatsapp}>
                    <input name="whatsapp" placeholder={T.contact.whatsappPh} type="tel" />
                  </Field>
                  <BudgetSlider value={budget} onChange={setBudget} />
                  <Field label={T.contact.problem}>
                    <textarea name="message" placeholder={T.contact.problemPh} rows={4} required />
                  </Field>
                  <div>
                    <HumanCheck
                      onToken={t => { token.current = t; if (t) setCheck('idle'); }}
                      onFail={() => setCheck('failed')}
                      resetRef={resetCheck}
                    />
                    {check !== 'idle' && (
                      <p role="alert" className="human-check-msg">{check === 'failed' ? T.contact.checkFailed : T.contact.checkMissing}</p>
                    )}
                  </div>
                </div>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginTop:20, gap:16}}>
                  <span className="muted mono" style={{fontSize:12}}>{T.contact.hint}</span>
                  <button type="submit" className="btn btn-accent" style={{flexShrink:0}} disabled={busy}>{busy ? T.contact.sending : T.contact.send}</button>
                </div>
                {status === 'error' && (
                  <p role="alert" style={{marginTop:14, fontSize:14, color:'#F87171'}}>
                    {T.contact.error}
                  </p>
                )}
              </form>
            )}
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 880px){ .contact-grid{ grid-template-columns: 1fr !important; } }
      ` }} />
    </section>
  );
}

function Field({ label, children }){
  return (
    <label style={{display:'grid', gap:6}}>
      <span className="mono muted" style={{fontSize:11, letterSpacing:'.06em', textTransform:'uppercase'}}>{label}</span>
      {children}
      <style dangerouslySetInnerHTML={{ __html: `
        label input, label textarea{
          font-family: var(--font-body); font-size: 15px;
          padding: 12px 14px; border-radius: 10px;
          border: 1px solid var(--line-strong);
          background: var(--bg);
          color: inherit;
          outline: none;
          width: 100%;
          transition: border-color .15s, box-shadow .15s;
          resize: vertical;
        }
        body[data-theme="dark"] label input, body[data-theme="dark"] label textarea{
          background: var(--dark-bg-2); border-color: var(--dark-line);
        }
        label input:focus, label textarea:focus{
          border-color: var(--accent);
          box-shadow: 0 0 0 4px color-mix(in oklab, var(--accent) 18%, transparent);
        }
      ` }} />
    </label>
  );
}

/* ------------------- Footer ------------------- */

function Footer(){
  return (
    <footer className="section-dark" style={{padding:'64px 0 32px', borderTop:'1px solid rgba(255,255,255,0.05)'}}>
      <div className="wrap">
        <div style={{display:'grid', gridTemplateColumns:'1.4fr 1fr 1fr 1fr', gap:48}} className="footer-grid">
          <div>
            <div className="brand" style={{color:'var(--dark-ink)'}}>
              <span>Agência Byte</span>
            </div>
            <p className="muted" style={{maxWidth:280, marginTop:16, fontSize:14}}>{T.footer.tagline}</p>
            {/* <div className="mono muted" style={{fontSize:12, marginTop:24}}>v2.0 · 2026.05</div> */}
          </div>
          <FooterCol title={T.footer.services} items={Object.entries(T.footer.svc).map(([slug, label]) => ({label, href: svcRoute(slug, LANG)}))} />
          <FooterCol title={T.footer.company} items={[
            {label: T.footer.about, href: '#sobre'},
            {label: T.footer.process, href: '#processo'},
            {label: T.footer.transformation, href: ROUTES.transformation[LANG]},
            {label: T.footer.calculator, href: ROUTES.calculator[LANG]},
            // Página de região: só existe em português (i18n/regioes.mjs).
            ...(ROUTES['regiao:ponta-grossa'][LANG] ? [{label: 'Ponta Grossa · PR', href: ROUTES['regiao:ponta-grossa'][LANG]}] : [])
          ]} />
          <div>
            <div className="mono" style={{fontSize:11, letterSpacing:'.08em', color:'var(--accent)', textTransform:'uppercase'}}>{T.footer.contact}</div>
            <ul style={{listStyle:'none', padding:0, margin:'14px 0 0', display:'grid', gap:10}}>
              <li style={{fontSize:14}}><a href="mailto:hello@agenciabyte.com" className="ul-link" style={{textDecoration:'none', opacity:.85}}>hello@agenciabyte.com</a></li>
              <li style={{fontSize:14}}><a href="https://wa.me/5542984224363" target="_blank" rel="noopener noreferrer" className="ul-link" style={{textDecoration:'none', opacity:.85}}>+55 42 98422-4363</a></li>
              <li style={{fontSize:14}}><a href="https://calendly.com/hello-agenciabyte/30min" target="_blank" rel="noopener noreferrer" className="ul-link" style={{textDecoration:'none', opacity:.85}}>{T.footer.schedule}</a></li>
            </ul>
            <div style={{display:'flex', gap:8, marginTop:16}}>
              <SocialLink href="https://www.instagram.com/agenciabyte.ia" label="Instagram">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                <circle cx="12" cy="12" r="4"/>
                <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" stroke="none"/>
              </SocialLink>
              <SocialLink href="https://www.linkedin.com/company/byte-agencia" label="LinkedIn">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
                <rect x="2" y="9" width="4" height="12"/>
                <circle cx="4" cy="4" r="2"/>
              </SocialLink>
            </div>
          </div>
        </div>
        <div style={{borderTop:'1px solid rgba(255,255,255,0.08)', marginTop:48, paddingTop:24, display:'flex', justifyContent:'space-between', flexWrap:'wrap', gap:16}}>
          <div className="muted mono" style={{fontSize:12, display:'grid', gap:6}}><span>{T.footer.rights}</span><span>{T.footer.legal}</span></div>
          <div className="mono" style={{fontSize:12, display:'flex', gap:14}}>
            <span><span className="muted">status:</span> <span style={{color:'#5DD3A8'}}>{T.footer.operational}</span></span>
            <span className="muted">build #2.0.412</span>
          </div>
        </div>
      </div>
      <style dangerouslySetInnerHTML={{ __html: `
        @media (max-width: 880px){ .footer-grid{ grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 540px){ .footer-grid{ grid-template-columns: 1fr !important; } }
      ` }} />
    </footer>
  );
}

function SocialLink({ href, label, children }){
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} style={{display:'inline-flex', alignItems:'center', justifyContent:'center', width:32, height:32, borderRadius:8, border:'1px solid rgba(255,255,255,0.12)', color:'rgba(255,255,255,0.5)', transition:'color .15s, border-color .15s'}} onMouseEnter={e=>{e.currentTarget.style.color='#fff';e.currentTarget.style.borderColor='rgba(255,255,255,0.3)'}} onMouseLeave={e=>{e.currentTarget.style.color='rgba(255,255,255,0.5)';e.currentTarget.style.borderColor='rgba(255,255,255,0.12)'}}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
    </a>
  );
}

function FooterCol({ title, items }){
  return (
    <div>
      <div className="mono" style={{fontSize:11, letterSpacing:'.08em', color:'var(--accent)', textTransform:'uppercase'}}>{title}</div>
      <ul style={{listStyle:'none', padding:0, margin:'14px 0 0', display:'grid', gap:10}}>
        {items.map(i => {
          const label = typeof i === 'object' ? i.label : i;
          const href  = typeof i === 'object' ? i.href  : '#';
          const extra = href.startsWith('http') ? {target:'_blank', rel:'noopener noreferrer'} : {};
          return <li key={label} style={{fontSize:14}}><a href={href} className="ul-link" style={{textDecoration:'none', opacity:.85}} {...extra}>{label}</a></li>;
        })}
      </ul>
    </div>
  );
}

Object.assign(window.AB, { Process, Clients, Contact, Footer });
