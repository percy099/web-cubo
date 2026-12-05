/* CUBO — Main App: sections compose into landing */
const { useState: useStateA, useEffect: useEffectA, useRef: useRefA } = React;

const TEAM = [
{ name: 'Luis Fernando Piñon', role: 'Head of Strategy',       bio: 'Define la visión y la dirección a largo plazo de CUBO.',     initials: 'LP', photo: 'assets/team/luis-fernando.jpeg' },
{ name: 'Patricia Esparza',     role: 'Growth & Content',       bio: 'Voz, narrativa y comunidad alrededor de la marca.',            initials: 'PE', photo: 'assets/team/patricia-esparza.jpeg' },
{ name: 'Percy Quezada',        role: 'Tech Lead',              bio: 'Decisiones técnicas y arquitectura detrás del producto.',      initials: 'PQ', photo: 'assets/team/percy-quezada.jpeg' },
{ name: 'Manuel Aranda',        role: 'Automation Engineer',    bio: 'Procesos limpios y operación sin fricción.',                   initials: 'MA', photo: 'assets/team/manuel-aranda.jpeg' },
{ name: 'Marcelo Quezada',      role: 'Financial Strategy',     bio: 'Decisiones financieras que sostienen el crecimiento.',         initials: 'MQ', photo: 'assets/team/marcelo-quezada.jpeg' },
{ name: 'Victor Peña',          role: 'Business Development',   bio: 'Alianzas comerciales y nuevos mercados para CUBO.',            initials: 'VP', photo: 'assets/team/victor-pena.jpeg' }];


function useReveal() {
  useEffectA(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {if (e.isIntersecting) e.target.classList.add('in');});
    }, { threshold: 0.12 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Nav() {
  const [open, setOpen] = useStateA(false);
  const [active, setActive] = useStateA('');
  const close = () => setOpen(false);

  useEffectA(() => {
    const ids = ['quiz', 'soluciones', 'productos', 'equipo', 'contacto'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id); });
    }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <nav className={`nav ${open ? 'is-open' : ''}`}>
      <a className="brand" href="#top" onClick={close}>
        <CuboMark />
        <span>CUBO</span>
      </a>
      <ul>
        <li style={{ fontSize: "16px" }}><a href="#productos" className={active === 'productos' ? 'is-active' : ''} onClick={close}>Productos</a></li>
        <li style={{ fontSize: "16px" }}><a href="#quiz" className={active === 'quiz' ? 'is-active' : ''} onClick={close}>Encuentra tu equipo</a></li>
        <li style={{ fontSize: "16px" }}><a href="#soluciones" className={active === 'soluciones' ? 'is-active' : ''} onClick={close}>Soluciones</a></li>
        <li style={{ fontSize: "16px" }}><a href="#equipo" className={active === 'equipo' ? 'is-active' : ''} onClick={close}>Equipo</a></li>
        <li style={{ fontSize: "16px" }}><a href="#contacto" className={active === 'contacto' ? 'is-active' : ''} onClick={close}>Contacto</a></li>
      </ul>
      <a className="cta" href="https://wa.me/51920768860?text=Hola%20solicito%20informaci%C3%B3n" target="_blank" rel="noopener" onClick={close}>
        <svg className="cta-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347zM12.05 21.785h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.208c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.002 5.45-4.437 9.833-9.885 9.833zm8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z" />
        </svg>
        <span className="cta-label">WhatsApp</span>
      </a>
      <button className="nav-toggle" aria-label="Menú" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span></span><span></span><span></span>
      </button>
    </nav>);

}

function HeroField() {
  const canvasRef = useRefA(null);

  useEffectA(() => {
    const canvas = canvasRef.current;
    const section = canvas && canvas.closest('.hero');
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const CUBE_R = 40;
    const CUBE_RADIUS = 110;
    const BASE_ALPHA = 0.05;
    const ACTIVE_ALPHA = 0.6;
    const EDGE_FADE_ZONE = 0.13;
    const EDGE_FADE_ZONE_Y = 0.3;
    const DARK = [10, 10, 10];
    const GOLD = [138, 110, 58];
    const ISO_SCALE = 3.2; // isotype PNG's own hex glyph vs its canvas bounds, measured

    let width = 0, height = 0, slots = [], raf = null, active = false;
    const mouse = { x: 0, y: 0, active: false };
    let userSpot = { x: 0, y: 0, alpha: 0 };

    function downsampleToward(src, targetSize) {
      let cur = src, curSize = cur.width;
      while (curSize / 2 >= targetSize) {
        const half = curSize / 2;
        const next = document.createElement('canvas');
        next.width = half; next.height = half;
        const nctx = next.getContext('2d');
        nctx.imageSmoothingEnabled = true;
        nctx.imageSmoothingQuality = 'high';
        nctx.drawImage(cur, 0, 0, half, half);
        cur = next; curSize = half;
      }
      return cur;
    }

    let isoTinted = null;
    const isoImg = new Image();
    isoImg.onload = () => {
      const off = document.createElement('canvas');
      off.width = isoImg.naturalWidth;
      off.height = isoImg.naturalHeight;
      const octx = off.getContext('2d');
      octx.drawImage(isoImg, 0, 0);
      octx.globalCompositeOperation = 'source-in';
      octx.fillStyle = `rgb(${GOLD[0]}, ${GOLD[1]}, ${GOLD[2]})`;
      octx.fillRect(0, 0, off.width, off.height);
      // Downscaling a 2000px source straight to ~128px in one drawImage call
      // aliases badly (single-step bilinear over a 15x reduction). Pre-shrink
      // it in halving steps once, so per-frame draws blit an already-sharp bitmap.
      isoTinted = downsampleToward(off, CUBE_R * ISO_SCALE * 2);
    };
    isoImg.src = 'assets/cubo-isotype.png';

    function edgeFade1D(pos, size, zoneFrac) {
      const zone = size * zoneFrac;
      let t = 1;
      if (pos < zone) t = pos / zone;
      else if (pos > size - zone) t = (size - pos) / zone;
      t = Math.max(0, Math.min(1, t));
      return t * t * (3 - 2 * t);
    }

    function buildSlots() {
      slots = [];
      const wStep = Math.sqrt(3) * CUBE_R;
      const hStep = 1.5 * CUBE_R;
      const rows = Math.ceil(height / hStep) + 2;
      const cols = Math.ceil(width / wStep) + 2;
      for (let row = -1; row < rows; row++) {
        const parity = ((row % 2) + 2) % 2;
        const xOffset = parity ? wStep / 2 : 0;
        for (let col = -1; col < cols; col++) {
          const x = col * wStep + xOffset;
          const y = row * hStep;
          const fade = edgeFade1D(x, width, EDGE_FADE_ZONE) * edgeFade1D(y, height, EDGE_FADE_ZONE_Y);
          slots.push({ x, y, glow: 0, isoT: 0, edgeFade: fade });
        }
      }
    }

    function hexVerts(cx, cy, r) {
      const v = (deg) => {
        const a = (deg * Math.PI) / 180;
        return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
      };
      return [v(-90), v(-30), v(30), v(90), v(150), v(210)];
    }

    function pointInHex(px, py, cx, cy, r) {
      const dx = px - cx, dy = py - cy;
      if (dx * dx + dy * dy > r * r) return false;
      const poly = hexVerts(cx, cy, r);
      let inside = false;
      for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
        const [xi, yi] = poly[i], [xj, yj] = poly[j];
        const intersect = (yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi;
        if (intersect) inside = !inside;
      }
      return inside;
    }

    function drawIsoCube(cx, cy, r, alpha, color, lineWidth) {
      const v = (deg) => {
        const a = (deg * Math.PI) / 180;
        return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
      };
      const V1 = v(-90), V2 = v(-30), V3 = v(30), V4 = v(90), V5 = v(150), V6 = v(210);
      ctx.strokeStyle = `rgba(${color[0] | 0}, ${color[1] | 0}, ${color[2] | 0}, ${alpha.toFixed(3)})`;
      ctx.lineWidth = lineWidth;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(V1[0], V1[1]);
      ctx.lineTo(V2[0], V2[1]);
      ctx.lineTo(V3[0], V3[1]);
      ctx.lineTo(V4[0], V4[1]);
      ctx.lineTo(V5[0], V5[1]);
      ctx.lineTo(V6[0], V6[1]);
      ctx.closePath();
      ctx.moveTo(cx, cy); ctx.lineTo(V2[0], V2[1]);
      ctx.moveTo(cx, cy); ctx.lineTo(V6[0], V6[1]);
      ctx.moveTo(cx, cy); ctx.lineTo(V4[0], V4[1]);
      ctx.stroke();
    }

    function render() {
      ctx.clearRect(0, 0, width, height);

      if (reduceMotion) {
        userSpot.x = mouse.x; userSpot.y = mouse.y; userSpot.alpha = mouse.active ? 1 : 0;
      } else if (mouse.active) {
        userSpot.x += (mouse.x - userSpot.x) * 0.14;
        userSpot.y += (mouse.y - userSpot.y) * 0.14;
        userSpot.alpha += (1 - userSpot.alpha) * 0.12;
      } else {
        userSpot.alpha += (0 - userSpot.alpha) * 0.08;
      }

      let hoverSlot = null;
      if (mouse.active) {
        for (const s of slots) {
          if (pointInHex(mouse.x, mouse.y, s.x, s.y, CUBE_R)) { hoverSlot = s; break; }
        }
      }

      slots.forEach((slot) => {
        let target = 0;
        if (userSpot.alpha > 0.01) {
          const dUser = Math.hypot(slot.x - userSpot.x, slot.y - userSpot.y);
          if (dUser < CUBE_RADIUS) target = Math.max(target, (1 - dUser / CUBE_RADIUS) * userSpot.alpha);
        }
        slot.glow = reduceMotion ? target : slot.glow + (target - slot.glow) * 0.12;

        const isoTarget = slot === hoverSlot ? 1 : 0;
        slot.isoT = reduceMotion ? isoTarget : slot.isoT + (isoTarget - slot.isoT) * 0.18;

        const alpha = (BASE_ALPHA + slot.glow * (ACTIVE_ALPHA - BASE_ALPHA)) * slot.edgeFade * (1 - slot.isoT);
        if (alpha > 0.003) {
          const color = [
            DARK[0] + (GOLD[0] - DARK[0]) * slot.glow,
            DARK[1] + (GOLD[1] - DARK[1]) * slot.glow,
            DARK[2] + (GOLD[2] - DARK[2]) * slot.glow
          ];
          drawIsoCube(slot.x, slot.y, CUBE_R, alpha, color, 1.1 + slot.glow * 0.6);
        }

        if (isoTinted && slot.isoT > 0.01) {
          const size = CUBE_R * ISO_SCALE;
          ctx.save();
          ctx.imageSmoothingEnabled = true;
          ctx.imageSmoothingQuality = 'high';
          ctx.globalAlpha = slot.isoT * slot.edgeFade;
          ctx.drawImage(isoTinted, slot.x - size / 2, slot.y - size / 2, size, size);
          ctx.restore();
        }
      });

      if (!reduceMotion && active) raf = requestAnimationFrame(render);
    }

    function onMove(e) {
      if (!active) return;
      const rect = section.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      mouse.active = true;
      if (reduceMotion) render(0);
    }

    function onLeave() {
      mouse.active = false;
      if (reduceMotion) render(0);
    }

    function resize() {
      const rect = section.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      active = width >= 900;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (raf) { cancelAnimationFrame(raf); raf = null; }
      if (!active) { ctx.clearRect(0, 0, width, height); return; }
      buildSlots();
      userSpot = { x: width / 2, y: height / 2, alpha: 0 };
      if (reduceMotion) render(0);
      else raf = requestAnimationFrame(render);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(section);
    resize();
    section.addEventListener('pointermove', onMove);
    section.addEventListener('pointerleave', onLeave);

    return () => {
      ro.disconnect();
      section.removeEventListener('pointermove', onMove);
      section.removeEventListener('pointerleave', onLeave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-field" aria-hidden="true" />;
}

function Hero() {
  return (
    <section className="hero" id="top">
      <HeroField />

      <div className="section-eyebrow reveal">CUBO / EQUIPAMIENTO TECNOLÓGICO</div>

      <div className="hero-title-wrap">
        <h1 className="hero-title">
          <span className="block">Piensa</span>
          <span className="block">en <span className="italic">forma.</span></span>
        </h1>
        <p className="hero-lede reveal">
          Equipamiento tecnológico pensado, no improvisado. Cinco perfiles claros, hardware Lenovo certificado y la decisión correcta — no diez similares.
        </p>
      </div>

      <div className="hero-cluster reveal">
        <a className="btn btn-primary" href="#productos">
          Ver equipos →
        </a>
        <a className="hero-cta-alt" href="https://wa.me/51920768860?text=Hola%20solicito%20informaci%C3%B3n" target="_blank" rel="noopener">
          ¿Prefieres hablar con un asesor? <span>WhatsApp</span>
        </a>
      </div>
    </section>);

}

function Philosophy() {
  return (
    <section className="philosophy philosophy-bridge">
      <div className="philosophy-bridge-inner reveal">
        <h2 className="bridge-headline">
          ¿Viste las 5 líneas y aún no sabes <em>cuál es la tuya?</em>
        </h2>
        <a className="bridge-cta" href="#quiz">
          <span>Resuélvelo en 4 preguntas</span>
          <span className="bridge-arrow">↓</span>
        </a>
      </div>
    </section>);

}

function QuizSection({ onSelectLinea }) {
  return (
    <section className="quiz" id="quiz">
      <div className="section-eyebrow reveal">ENCUENTRA TU EQUIPO / 4 PREGUNTAS</div>
      <div className="reveal"><Quiz onSelectLinea={onSelectLinea} /></div>
    </section>);

}

function Solutions({ audience, setAudience }) {
  const countFor = (aud) => Object.values(LINEAS).filter((l) => l.audiences.includes(aud)).length;
  const choose = (key) => setAudience(audience === key ? null : key);

  return (
    <section className="solutions" id="soluciones">
      <div className="solutions-head reveal">
        <h2>Soluciones según tu <em>forma</em> de trabajar.</h2>
        <p>No según catálogo. Personas y empresas tienen necesidades distintas. Te entregamos un camino claro para cada una.</p>
      </div>

      <div className="solutions-grid reveal">
        <div
          className={`solution-card sol-personal ${audience === 'personal' ? 'is-active' : ''}`}
          onClick={() => choose('personal')}>
          <span className="tag">— PERSONAL / B2C</span>
          <h3>Personal</h3>
          <p>Profesionales, creativos, gamers y desarrolladores. Te asesoramos para encontrar el equipo que coincide con tu uso real — desde tu primera laptop hasta una estación profesional.</p>
          <ul>
            <li>Asesoría 1:1 por WhatsApp</li>
            <li>Recomendación según perfil</li>
            <li>Garantía oficial Lenovo</li>
            <li>Setup completo: equipo + periféricos</li>
          </ul>
          <span className="corner">→ 01 · {countFor('personal')} perfiles</span>
        </div>
        <div
          className={`solution-card sol-business ${audience === 'business' ? 'is-active' : ''}`}
          onClick={() => choose('business')}>
          <span className="tag">— BUSINESS / B2B</span>
          <h3>Business</h3>
          <p>Para áreas de IT y compras corporativas. Volumen, estandarización y soporte directo. Equipamos a tu organización con hardware certificado y duradero, pensado para tus flujos.</p>
          <ul>
            <li>Cotizaciones por volumen</li>
            <li>Despliegue y onboarding</li>
            <li>Soporte y reposición priorizada</li>
            <li>Estandarización por perfil</li>
          </ul>
          <span className="corner">→ 02 · {countFor('business')} perfiles</span>
        </div>
      </div>
    </section>);
}

function Lenovo() {
  return (
    <section className="lenovo">
      <div className="lenovo-inner reveal">
        <div className="lenovo-left">
          <div className="eyebrow">— DISTRIBUIDOR OFICIAL</div>
          <h2>Hardware <em>certificado</em>, no genérico.</h2>
          <p>Ser distribuidores oficiales de Lenovo nos garantiza ofrecer equipamiento certificado, duradero y adaptado a las necesidades específicas de cada usuario. Nada que vendemos llega por accidente.</p>
        </div>
        <div className="lenovo-right">
          <div className="lenovo-logo-block" aria-label="Lenovo — distribuidor oficial">
            <img src="assets/lenovo-logo.png" alt="Lenovo" />
            <span className="lenovo-corner mono">— PARTNER</span>
            <span className="lenovo-corner-br mono">OFICIAL ·</span>
          </div>
          <div className="lenovo-fact">
            <div className="lenovo-fact-num mono" style={{ fontFamily: "Quicksand" }}>04</div>
            <div className="lenovo-fact-body">
              <div className="lenovo-fact-label mono">AÑOS DE CUBO EN EL MERCADO</div>
              <div className="lenovo-fact-desc">Más de cuatro años acompañando a personas y empresas en el Perú con decisiones de tecnología claras.</div>
            </div>
          </div>
        </div>
      </div>
    </section>);

}

function Team() {
  return (
    <section className="team" id="equipo">
      <div className="section-eyebrow reveal">¿QUIÉNES LE DAN FORMA A CUBO? / 06 PERSONAS</div>
      <div className="team-head reveal">
        <h2>Las personas detrás <em>de la forma.</em></h2>
      </div>
      <div className="team-grid reveal">
        {TEAM.map((m, i) =>
        <div className="team-card" key={m.name}>
            <span className="idx mono">— 0{i + 1} / 06</span>
            <div className="avatar">
              <img src={m.photo} alt={m.name} className="avatar-img" />
              <span className="initials">{m.initials}</span>
            </div>
            <div>
              <div className="role">{m.role}</div>
              <div className="name">{m.name}</div>
              <div className="bio">{m.bio}</div>
            </div>
          </div>
        )}
      </div>
    </section>);

}

function Contact() {
  const [form, setForm] = useStateA({ name: '', email: '', org: '', tipo: 'Personal', perfil: 'No estoy seguro', mensaje: '' });
  const [sent, setSent] = useStateA(false);
  const [touched, setTouched] = useStateA({});
  const [attempted, setAttempted] = useStateA(false);
  const touch = (k) => setTouched((t) => ({ ...t, [k]: true }));

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim());
  const valid = form.name.trim() && form.email.trim() && emailValid && form.mensaje.trim();
  const missing = [];
  if (!form.name.trim()) missing.push('nombre');
  if (!form.email.trim() || !emailValid) missing.push('email válido');
  if (!form.mensaje.trim()) missing.push('mensaje');
  const showHint = !valid && (attempted || touched.name || touched.email || touched.mensaje);

  const send = (e) => {
    e.preventDefault();
    if (!valid) { setAttempted(true); return; }
    const msg = `Hola CUBO 👋\n\n*Nombre:* ${form.name}\n*Email:* ${form.email}${form.org ? `\n*Empresa:* ${form.org}` : ''}\n*Tipo:* ${form.tipo}\n*Perfil:* ${form.perfil}\n\n${form.mensaje}`;
    window.open(`https://wa.me/51920768860?text=${encodeURIComponent(msg)}`, '_blank');
    setSent(true);
  };

  return (
    <section className="contact" id="contacto">
      <div className="section-eyebrow reveal">CONTACTO / COTIZACIÓN</div>
      <div className="contact-inner">
        <div className="contact-left reveal">
          <h2>Una <em>conversación</em>, no un catálogo.</h2>
          <p>Cuéntanos cómo trabajas y te respondemos con la decisión correcta. Sin formularios infinitos, sin esperas. Directo a WhatsApp con una persona real.</p>
          <div className="channels">
            <a className="contact-channel" href="https://wa.me/51920768860?text=Hola%20solicito%20informaci%C3%B3n" target="_blank" rel="noopener">
              <span className="ch-label">WHATSAPP</span>
              <span>+51 920 768 860</span>
              <span className="arrow">→</span>
            </a>
            <a className="contact-channel" href="mailto:info@cubo.com.pe">
              <span className="ch-label">EMAIL</span>
              <span>info@cubo.com.pe</span>
              <span className="arrow">→</span>
            </a>
            <div className="contact-channel">
              <span className="ch-label">UBICACIÓN</span>
              <span>Lima, Perú</span>
            </div>
            <div className="contact-channel">
              <span className="ch-label">HORARIO</span>
              <span>Lun — Sáb · 9:00 a 21:30</span>
            </div>
          </div>
        </div>

        <form className="contact-form reveal" onSubmit={send}>
          {sent ?
          <div className="form-success">
              <div className="check-mark">✓</div>
              <h4>Te abrimos WhatsApp</h4>
              <p>Si no se abrió automáticamente, escríbenos al +51 920 768 860 con tu mensaje. Te respondemos en horario de oficina.</p>
              <button type="button" className="btn btn-ghost" onClick={() => setSent(false)} style={{ marginTop: 8 }}>Enviar otro mensaje</button>
            </div> :

          <>
              <div className="form-eyebrow">— SOLICITA UNA COTIZACIÓN</div>
              <div className="field">
                <label>Nombre completo <span className="req">*</span></label>
                <input type="text" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} onBlur={() => touch('name')} placeholder="¿Cómo te llamas?" />
              </div>
              <div className="field-row">
                <div className="field">
                  <label>Email <span className="req">*</span></label>
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} onBlur={() => touch('email')} placeholder="tu@email.com" />
                  {(touched.email || attempted) && form.email.trim() && !emailValid &&
                  <span className="field-error">Ingresa un email válido.</span>
                  }
                </div>
                <div className="field">
                  <label>Empresa (opcional)</label>
                  <input type="text" value={form.org} onChange={(e) => setForm({ ...form, org: e.target.value })} placeholder="—" />
                </div>
              </div>
              <div className="field-row">
                <div className="field">
                  <label>Tipo</label>
                  <select value={form.tipo} onChange={(e) => setForm({ ...form, tipo: e.target.value })}>
                    <option>Personal</option>
                    <option>Business</option>
                  </select>
                </div>
                <div className="field">
                  <label>Perfil de interés</label>
                  <select value={form.perfil} onChange={(e) => setForm({ ...form, perfil: e.target.value })}>
                    <option>No estoy seguro</option>
                    <option>Essential</option>
                    <option>Performance</option>
                    <option>Gamer</option>
                    <option>Designer</option>
                    <option>Programmer</option>
                  </select>
                </div>
              </div>
              <div className="field">
                <label>Mensaje <span className="req">*</span></label>
                <textarea value={form.mensaje} onChange={(e) => setForm({ ...form, mensaje: e.target.value })} onBlur={() => touch('mensaje')} placeholder="Cuéntanos cómo trabajas, qué necesitas, cuándo lo necesitas..." />
              </div>
              {showHint &&
              <div className="form-hint">Falta: {missing.join(', ')}.</div>
              }
              <button type="submit" className="submit-btn" disabled={!valid}>
                Enviar por WhatsApp →
              </button>
            </>
          }
        </form>
      </div>
    </section>);

}

function Footer({ onSelectLinea }) {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div className="footer-brand">CUBO. <em>Piensa en forma.</em></div>
        <div className="footer-col">
          <h4>Navegación</h4>
          <ul>
            <li><a href="#productos">Productos</a></li>
            <li><a href="#quiz">Encuentra tu equipo</a></li>
            <li><a href="#soluciones">Soluciones</a></li>
            <li><a href="#equipo">Equipo</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Líneas</h4>
          <ul>
            <li><a href="#productos" onClick={() => onSelectLinea && onSelectLinea('essential')}>Essential</a></li>
            <li><a href="#productos" onClick={() => onSelectLinea && onSelectLinea('performance')}>Performance</a></li>
            <li><a href="#productos" onClick={() => onSelectLinea && onSelectLinea('gamer')}>Gamer</a></li>
            <li><a href="#productos" onClick={() => onSelectLinea && onSelectLinea('designer')}>Designer</a></li>
            <li><a href="#productos" onClick={() => onSelectLinea && onSelectLinea('programmer')}>Programmer</a></li>
          </ul>
        </div>
        <div className="footer-col">
          <h4>Contacto</h4>
          <ul>
            <li><a href="https://wa.me/51920768860?text=Hola%20solicito%20informaci%C3%B3n" target="_blank" rel="noopener">WhatsApp</a></li>
            <li><a href="mailto:info@cubo.com.pe">info@cubo.com.pe</a></li>
            <li><a href="#contacto">Cotización</a></li>
          </ul>
        </div>
      </div>
      <div className="footer-bottom">
        <span className="mark-mini">
          <CuboMark />
          CUBO © 2026
        </span>
        <span>Distribuidor oficial Lenovo · Lima, Perú</span>
        <span>v1.0 — Piensa en forma.</span>
      </div>
    </footer>);

}

function App() {
  useReveal();
  const [activeLinea, setActiveLinea] = useStateA(() => {
    const wanted = new URLSearchParams(window.location.search).get('linea');
    return (wanted && LINEAS[wanted]) ? wanted : Object.keys(LINEAS)[0];
  });
  const [audience, setAudience] = useStateA(null);
  useEffectA(() => {
    if (!window.location.hash) return;
    const el = document.querySelector(window.location.hash);
    if (el) el.scrollIntoView();
  }, []);
  return (
    <>
      <Nav />
      <Hero />
      <Solutions audience={audience} setAudience={setAudience} />
      <Productos activeLinea={activeLinea} setActiveLinea={setActiveLinea} audience={audience} setAudience={setAudience} />
      <Lenovo />
      <Philosophy />
      <QuizSection onSelectLinea={setActiveLinea} />
      <Team />
      <Contact />
      <Footer onSelectLinea={setActiveLinea} />
    </>);

}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);