/* CUBO — Catálogo de productos */
const { useState: useStateP, useEffect: useEffectP, useRef: useRefP, useLayoutEffect: useLayoutEffectP } = React;

/* Única fuente de verdad para las 5 líneas CUBO — la usan Productos, Quiz y Soluciones. */
const LINEAS = {
  essential: {
    name: 'Essential', tagline: 'Lo indispensable, bien hecho.', accent: '#e7cb8f',
    tag: 'Trabajo diario', desc: 'Para oficina, navegación y productividad. Equipos livianos, eficientes y con la durabilidad que necesitas.',
    use: 'Oficina · Navegación', pow: 'Eficiencia', audiences: ['personal', 'business']
  },
  performance: {
    name: 'Performance', tagline: 'Que el equipo nunca sea el cuello de botella.', accent: '#d1a25a',
    tag: 'Multitarea constante', desc: 'Velocidad de procesamiento para quien mantiene varias apps, pestañas y videollamadas en paralelo.',
    use: 'Multitarea · Productividad', pow: 'Velocidad', audiences: ['personal', 'business']
  },
  gamer: {
    name: 'Gamer', tagline: 'Potencia gráfica para gráficos ultrarrealistas.', accent: '#c17a52',
    tag: 'Gráficos ultrarrealistas', desc: 'Potencia gráfica seria para gaming exigente. Frames, refresh y respuesta para no dejar que nada te frene.',
    use: 'Gaming · 3D', pow: 'GPU dedicada', audiences: ['personal']
  },
  designer: {
    name: 'Designer', tagline: 'Color preciso, GPU y memoria para contenido.', accent: '#d9a2a0',
    tag: 'Diseño visual y contenido', desc: 'Color preciso, GPU para render y memoria para proyectos pesados de imagen, video y motion.',
    use: 'Diseño · Video', pow: 'Color + GPU', audiences: ['personal', 'business']
  },
  programmer: {
    name: 'Programmer', tagline: 'Núcleos, RAM y disco pensados para código.', accent: '#a6a06a',
    tag: 'Desarrollo y compilación', desc: 'Núcleos, RAM y velocidad de disco para builds rápidos, contenedores y entornos de desarrollo cómodos.',
    use: 'Dev · Compilación', pow: 'CPU + RAM', audiences: ['personal', 'business']
  }
};

const CATEGORIAS = { laptops: 'Laptops', monitores: 'Monitores', accesorios: 'Accesorios', docks: 'Docks', combo: 'Combo', mouse: 'Mouse', teclado: 'Teclado' };
const MARCAS = { lenovo: 'Lenovo', dell: 'Dell', logitech: 'Logitech', jabra: 'Jabra' };

const PRODUCTS = [
{ id: 'ideapad-slim-5', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'essential', img: 'assets/products/ideapad-slim-5.png',
  nombre: 'IdeaPad Slim 5', desc: 'Liviana, silenciosa y con batería que aguanta el día completo.',
  specs: ['Ryzen 7', '16GB', '512GB SSD'], precio: 2890, pantalla: '14" FHD IPS', peso: '1.4 kg', bateria: 'Hasta 12 h' },
{ id: 'thinkpad-e14', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'essential', img: 'assets/products/thinkpad-e14.png',
  nombre: 'ThinkPad E14 Gen 5', desc: 'La entrada corporativa: durable, certificada, sin lujos innecesarios.',
  specs: ['Core i5', '8GB', '256GB SSD'], precio: 2450, pantalla: '14" FHD IPS', peso: '1.6 kg', bateria: 'Hasta 10 h' },
{ id: 'thinkpad-t14', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'performance', img: 'assets/products/thinkpad-t14.png',
  nombre: 'ThinkPad T14 Gen 5', desc: 'Balance de rendimiento y durabilidad militar MIL-STD-810H.',
  specs: ['Core Ultra 5', '16GB', '512GB SSD'], precio: 4290, pantalla: '14" WUXGA IPS', peso: '1.4 kg', bateria: 'Hasta 14 h', badge: 'Más vendido' },
{ id: 'legion-pro-5i', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'gamer', img: 'assets/products/legion-pro-5i.jpg',
  nombre: 'Legion Pro 5i', desc: 'Refrigeración Coldfront, 240Hz y respuesta instantánea para gaming serio.',
  specs: ['Core i9', '16GB', 'RTX 4060'], precio: 7890, pantalla: '16" QHD 240Hz', peso: '2.5 kg', bateria: 'Hasta 6 h' },
{ id: 'legion-5i', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'gamer', img: 'assets/products/legion-5i.jpg',
  nombre: 'Legion 5i', desc: 'La puerta de entrada al gaming serio, sin concesiones en gráficos.',
  specs: ['Core i7', '16GB', 'RTX 4050'], precio: 5690, pantalla: '15.6" FHD 165Hz', peso: '2.4 kg', bateria: 'Hasta 6 h' },
{ id: 'yoga-slim-7i-pro', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'designer', img: 'assets/products/yoga-slim-7i-pro.png',
  nombre: 'Yoga Slim 7i Pro', desc: 'Pantalla OLED 2.8K para creativos y editores en movimiento.',
  specs: ['Core Ultra 9', '32GB', '1TB SSD'], precio: 8450, pantalla: '14.5" OLED 2.8K', peso: '1.4 kg', bateria: 'Hasta 10 h', badge: 'Nuevo' },
{ id: 'thinkpad-p16', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'designer', img: 'assets/products/thinkpad-p16.png',
  nombre: 'ThinkPad P16 Gen 2', desc: 'Workstation móvil certificada para CAD, 3D y video profesional.',
  specs: ['Core i9 HX', '64GB', 'RTX 4000 Ada'], precio: 14890, pantalla: '16" QHD+ IPS', peso: '2.8 kg', bateria: 'Hasta 8 h' },
{ id: 'thinkpad-x1-carbon', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'programmer', img: 'assets/products/thinkpad-x1-carbon.png',
  nombre: 'ThinkPad X1 Carbon Gen 12', desc: 'Ultraligera de negocios en fibra de carbono. Teclado premium para escribir código todo el día.',
  specs: ['Core Ultra 7', '32GB', '1TB SSD'], precio: 7290, pantalla: '14" 2.8K OLED', peso: '1.09 kg', bateria: 'Hasta 15 h', badge: "Editor's pick" },
{ id: 'thinkpad-t14s', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'programmer', img: 'assets/products/thinkpad-t14s.png',
  nombre: 'ThinkPad T14s Gen 5', desc: 'Compilaciones rápidas, teclado cómodo y TrackPoint para no soltar las teclas.',
  specs: ['Core Ultra 7', '16GB', '512GB SSD'], precio: 5190, pantalla: '14" WUXGA IPS', peso: '1.2 kg', bateria: 'Hasta 13 h' },
{ id: 'latitude-5450', catKey: 'laptops', marcaKey: 'dell', lineaKey: 'essential',
  nombre: 'Dell Latitude 5450', desc: 'Corporativa y confiable, con vPro para gestión IT sin sobresaltos.',
  specs: ['Core Ultra 5', '16GB', '512GB SSD'], precio: 2790, pantalla: '14" FHD IPS', peso: '1.5 kg', bateria: 'Hasta 11 h' },
{ id: 'dell-xps-14', catKey: 'laptops', marcaKey: 'dell', lineaKey: 'designer',
  nombre: 'Dell XPS 14', desc: 'Pantalla OLED 3.2K táctil y GPU dedicada para edición y color en movimiento.',
  specs: ['Core Ultra 7', '32GB', '1TB SSD', 'RTX 4050'], precio: 9290, pantalla: '14.5" 3.2K OLED táctil', peso: '1.66 kg', bateria: 'Hasta 10 h', badge: 'Nuevo' },
{ id: 'thinkvision-p27', catKey: 'monitores', marcaKey: 'lenovo', lineaKey: 'designer', img: 'assets/products/thinkvision-p27.png',
  nombre: 'ThinkVision P27h-30', desc: '27" QHD calibrado de fábrica para color-critical work.',
  specs: ['27" QHD', 'USB-C 90W', 'sRGB 99%'], precio: 1190, pantalla: '27" QHD IPS', peso: '5.6 kg', bateria: '—' },
{ id: 'thinkvision-t34', catKey: 'monitores', marcaKey: 'lenovo', lineaKey: 'programmer',
  nombre: 'ThinkVision T34w-30', desc: 'Ultrawide 34" curvo. Un monitor, cero split-screen mental.',
  specs: ['34" WQHD', 'Curvo 1500R', 'KVM'], precio: 2590, pantalla: '34" WQHD VA', peso: '8.9 kg', bateria: '—', badge: 'Nuevo' },
{ id: 'dell-u2723qe', catKey: 'monitores', marcaKey: 'dell', lineaKey: 'designer', img: 'assets/products/dell-u2723qe.png',
  nombre: 'Dell UltraSharp U2723QE', desc: '27" 4K IPS Black. El estándar de oficinas creativas serias.',
  specs: ['27" 4K', 'USB-C 90W', 'IPS Black'], precio: 2890, pantalla: '27" 4K IPS Black', peso: '6.2 kg', bateria: '—' },
{ id: 'alienware-aw2725df', catKey: 'monitores', marcaKey: 'dell', lineaKey: 'gamer', img: 'assets/products/alienware-aw2725df.png',
  nombre: 'Alienware AW2725DF', desc: '360Hz QD-OLED para el frame perfecto en cada disparo.',
  specs: ['27" QHD', 'QD-OLED 360Hz', '0.03ms'], precio: 3290, pantalla: '27" QHD QD-OLED', peso: '6.3 kg', bateria: '—', badge: 'Nuevo' },
{ id: 'thinkvision-t24i', catKey: 'monitores', marcaKey: 'lenovo', lineaKey: 'essential',
  nombre: 'ThinkVision T24i-30', desc: '24" FHD sin lujos, para la pantalla extra que toda oficina necesita.',
  specs: ['24" FHD', 'IPS 99% sRGB', 'Low Blue Light'], precio: 690, pantalla: '23.8" FHD IPS', peso: '3.8 kg', bateria: '—' },
{ id: 'tp-trackpoint-kb', catKey: 'teclado', marcaKey: 'lenovo', lineaKey: 'programmer',
  nombre: 'ThinkPad TrackPoint Keyboard II', desc: 'Teclado inalámbrico con TrackPoint. Para los que no sueltan las teclas.',
  specs: ['Bluetooth', '2.4GHz', 'Retroiluminado'], precio: 490, pantalla: '—', peso: '0.7 kg', bateria: 'Hasta 4 meses' },
{ id: 'logi-mx-keys-s', catKey: 'teclado', marcaKey: 'logitech', lineaKey: 'designer', img: 'assets/products/logi-mx-keys-s.png',
  nombre: 'Logitech MX Keys S', desc: 'Perfil bajo, retroiluminación inteligente y tipeo preciso para crear todo el día.',
  specs: ['Bluetooth', 'Retroiluminado', 'USB-C recargable'], precio: 470, pantalla: '—', peso: '0.81 kg', bateria: 'Hasta 10 días (retro. on)' },
{ id: 'logi-g915-tkl', catKey: 'teclado', marcaKey: 'logitech', lineaKey: 'gamer', img: 'assets/products/logi-g915-tkl.png',
  nombre: 'Logitech G915 TKL', desc: 'Mecánico inalámbrico de perfil bajo, sin numpad, para más espacio de mouse.',
  specs: ['LIGHTSPEED', 'Switches GL', 'RGB por tecla'], precio: 830, pantalla: '—', peso: '0.81 kg', bateria: 'Hasta 40 h' },
{ id: 'mx-master-3s', catKey: 'mouse', marcaKey: 'logitech', lineaKey: 'designer', img: 'assets/products/mx-master-3s.png',
  nombre: 'Logitech MX Master 3S', desc: 'El mouse silencioso de referencia. 8K DPI, scroll MagSpeed.',
  specs: ['8000 DPI', 'Silencioso', 'Multi-device'], precio: 349, pantalla: '—', peso: '0.14 kg', bateria: 'Hasta 70 días' },
{ id: 'logi-g502-x', catKey: 'mouse', marcaKey: 'logitech', lineaKey: 'gamer', img: 'assets/products/logi-g502-x.png',
  nombre: 'Logitech G502 X', desc: 'Switches híbridos LIGHTFORCE y sensor HERO 25K para precisión competitiva.',
  specs: ['25000 DPI', '13 botones', 'LIGHTFORCE'], precio: 290, pantalla: '—', peso: '0.089 kg', bateria: '—' },
{ id: 'logi-signature-m650', catKey: 'mouse', marcaKey: 'logitech', lineaKey: 'essential', img: 'assets/products/logi-signature-m650.png',
  nombre: 'Logitech Signature M650', desc: 'Clics silenciosos y ergonomía para el día a día de oficina.',
  specs: ['4000 DPI', 'Bluetooth', 'Silent Touch'], precio: 150, pantalla: '—', peso: '0.1 kg', bateria: 'Hasta 2 años' },
{ id: 'jabra-evolve2-75', catKey: 'accesorios', marcaKey: 'jabra', lineaKey: 'performance', img: 'assets/products/jabra-evolve2-75.jpg',
  nombre: 'Jabra Evolve2 75', desc: 'ANC de nivel oficina. Certificado para Teams y Zoom.',
  specs: ['ANC activo', '36h batería', 'Dual BT'], precio: 890, pantalla: '—', peso: '0.2 kg', bateria: 'Hasta 36 h' },
{ id: 'jabra-evolve2-40', catKey: 'accesorios', marcaKey: 'jabra', lineaKey: 'essential', img: 'assets/products/jabra-evolve2-40.jpg',
  nombre: 'Jabra Evolve2 40', desc: 'Auricular con cable para llamadas claras todo el día de oficina.',
  specs: ['3 micrófonos', 'USB-A/C', 'Certificado UC'], precio: 510, pantalla: '—', peso: '0.19 kg', bateria: '—' },
{ id: 'logi-brio-500', catKey: 'accesorios', marcaKey: 'logitech', lineaKey: 'essential', img: 'assets/products/logi-brio-500.png',
  nombre: 'Logitech Brio 500', desc: 'Webcam 1080p con auto-encuadre. Te ves como en tu mejor día.',
  specs: ['1080p', 'Auto-framing', 'USB-C'], precio: 429, pantalla: '—', peso: '0.1 kg', bateria: '—' },
{ id: 'logi-streamcam', catKey: 'accesorios', marcaKey: 'logitech', lineaKey: 'designer', img: 'assets/products/logi-streamcam.png',
  nombre: 'Logitech StreamCam', desc: 'Full HD 60fps con autoenfoque facial, pensada para crear contenido.',
  specs: ['1080p 60fps', 'USB-C', 'Autoenfoque IA'], precio: 620, pantalla: '—', peso: '0.17 kg', bateria: '—' },
{ id: 'tp-dock-usbc', catKey: 'docks', marcaKey: 'lenovo', lineaKey: 'performance', img: 'assets/products/tp-dock-usbc.png',
  nombre: 'ThinkPad Universal USB-C Dock', desc: 'Un cable, dos monitores 4K, red gigabit y carga 100W.',
  specs: ['USB-C', '100W PD', 'Dual 4K'], precio: 690, pantalla: '—', peso: '0.3 kg', bateria: '—' },
{ id: 'dell-wd22tb4', catKey: 'docks', marcaKey: 'dell', lineaKey: 'programmer',
  nombre: 'Dell Thunderbolt 4 Dock WD22TB4', desc: 'Hasta 4 monitores externos y 130W de carga por un solo cable.',
  specs: ['Thunderbolt 4', '130W PD', 'Hasta 4 monitores'], precio: 490, pantalla: '—', peso: '0.6 kg', bateria: '—' },
{ id: 'tp-dock-tb4', catKey: 'docks', marcaKey: 'lenovo', lineaKey: 'designer', img: 'assets/products/tp-dock-tb4.png',
  nombre: 'ThinkPad Universal Thunderbolt 4 Dock', desc: '8K a 30Hz o 4 monitores 4K a 60Hz: el ancho de banda que pide el video profesional.',
  specs: ['Thunderbolt 4', '40Gbps', 'Hasta 4x 4K@60Hz'], precio: 900, pantalla: '—', peso: '0.5 kg', bateria: '—' },
{ id: 'combo-home-office', catKey: 'combo', marcaKey: 'logitech', lineaKey: 'essential',
  nombre: 'Combo Home Office CUBO', desc: 'Mouse, teclado y webcam para armar tu estación de trabajo en un solo pedido.',
  specs: ['Mouse M650', 'Teclado compacto', 'Webcam 1080p'], precio: 890, pantalla: '—', peso: '—', bateria: '—' },
{ id: 'combo-gamer-setup', catKey: 'combo', marcaKey: 'logitech', lineaKey: 'gamer',
  nombre: 'Combo Gamer Setup CUBO', desc: 'Mouse y teclado gamer a juego, listos para competir desde el día uno.',
  specs: ['Mouse G502 X', 'Teclado G915 TKL', 'Ahorra vs. compra separada'], precio: 990, pantalla: '—', peso: '—', bateria: '—', badge: 'Nuevo' }
];

/* Rango de precio real de una línea, tomado de las laptops del catálogo — nunca un número de marketing aparte. */
function lineaPriceRange(lineaKey) {
  const precios = PRODUCTS.filter((p) => p.lineaKey === lineaKey && p.catKey === 'laptops').map((p) => p.precio);
  if (precios.length === 0) return '—';
  const min = Math.min(...precios);
  const max = Math.max(...precios);
  const fmt = (n) => `S/. ${n.toLocaleString('es-PE')}`;
  return min === max ? `Desde ${fmt(min)}` : `${fmt(min)} — ${fmt(max)}`;
}

function ProductIcon({ catKey }) {
  const stroke = { fill: 'none', stroke: 'var(--gold-text)', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (catKey === 'monitores') return (
    <svg width="56" height="56" viewBox="0 0 24 24" {...stroke}>
      <rect x="3" y="4" width="18" height="12" rx="1.2" />
      <path d="M9 20h6M12 16v4" />
    </svg>);
  if (catKey === 'accesorios' || catKey === 'mouse' || catKey === 'teclado' || catKey === 'combo') return (
    <svg width="56" height="56" viewBox="0 0 24 24" {...stroke}>
      <rect x="4" y="7" width="16" height="9" rx="2" />
      <path d="M7.5 10.5h.01M10.5 10.5h.01M13.5 10.5h.01M16.5 10.5h.01M9 13.5h6" />
    </svg>);
  if (catKey === 'docks') return (
    <svg width="56" height="56" viewBox="0 0 24 24" {...stroke}>
      <rect x="3" y="9" width="18" height="6" rx="1.5" />
      <path d="M6.5 12h.01M9.5 12h.01M12.5 12h.01M15.5 12h.01M18 12h.01" />
    </svg>);
  return (
    <svg width="56" height="56" viewBox="0 0 24 24" {...stroke}>
      <rect x="5" y="4.5" width="14" height="9.5" rx="1" />
      <path d="M2.5 18.5h19L20 15H4z" />
    </svg>);
}

function ProductMedia({ p, className }) {
  if (p.img) return <img className={className} src={p.img} alt={p.nombre} loading="lazy" draggable="false" />;
  return <ProductIcon catKey={p.catKey} />;
}

function ProductCard({ p, onOpen, clone }) {
  return (
    <div className="shelf-card" onClick={() => onOpen(p.id)} aria-hidden={clone || undefined}>
      <div className="product-media">
        <span className="product-cat-label mono">{CATEGORIAS[p.catKey]}</span>
        {p.badge && <span className="product-badge">{p.badge}</span>}
        <ProductMedia p={p} className="product-photo" />
      </div>
      <div className="product-body">
        <div className="product-brand mono">{MARCAS[p.marcaKey]}</div>
        <div className="product-name">{p.nombre}</div>
        <div className="product-desc">{p.desc}</div>
        <div className="product-specs">
          {p.specs.map((s) => <span className="spec-chip" key={s}>{s}</span>)}
        </div>
        <div className="product-footer">
          <div>
            <div className="product-price-label mono">Desde</div>
            <div className="product-price">S/ {p.precio.toLocaleString('es-PE')}</div>
          </div>
          <span className="product-cta">Ver →</span>
        </div>
      </div>
    </div>);
}

/* Cinta infinita: los productos se repiten en bucle y se arrastran (mouse, touch,
   trackpad) o se mueven con las flechas. La posición vive en un ref y se pinta con
   transform para no re-renderizar React en cada frame. */
function LineaShelf({ lineaKey, items, onOpen }) {
  const l = LINEAS[lineaKey];
  const viewportRef = useRefP(null);
  const trackRef = useRefP(null);
  const st = useRefP({ pos: 0, target: null, vel: 0, setW: 0, raf: 0, drag: null, moved: false });
  const [copies, setCopies] = useStateP(2);

  const paint = () => {
    const s = st.current;
    if (!trackRef.current || !s.setW) return;
    const x = -((((-s.pos) % s.setW) + s.setW) % s.setW);
    trackRef.current.style.transform = `translate3d(${x}px,0,0)`;
  };

  const tick = () => {
    const s = st.current;
    s.raf = 0;
    if (s.drag) return;
    if (s.target !== null) {
      const d = s.target - s.pos;
      if (Math.abs(d) < 0.5) { s.pos = s.target; s.target = null; } else s.pos += d * 0.16;
    } else if (Math.abs(s.vel) > 0.1) {
      s.pos += s.vel;
      s.vel *= 0.94;
    } else {
      s.vel = 0;
    }
    paint();
    if (s.target !== null || s.vel !== 0) s.raf = requestAnimationFrame(tick);
  };
  const run = () => { if (!st.current.raf) st.current.raf = requestAnimationFrame(tick); };

  // Mide el ancho de un juego completo de tarjetas y cuántas copias hacen falta para cubrir el visor.
  const measure = () => {
    const track = trackRef.current, vp = viewportRef.current;
    if (!track || !vp || track.children.length <= items.length) return;
    const s = st.current;
    s.setW = track.children[items.length].offsetLeft - track.children[0].offsetLeft;
    setCopies(Math.max(2, Math.ceil(vp.clientWidth / s.setW) + 2));
    paint();
  };

  useLayoutEffectP(() => {
    Object.assign(st.current, { pos: 0, target: null, vel: 0 });
    measure();
  }, [lineaKey, items.map((p) => p.id).join()]);

  useEffectP(() => {
    const onResize = () => measure();
    window.addEventListener('resize', onResize);
    const vp = viewportRef.current;
    const onWheel = (e) => {
      if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; // deja pasar el scroll vertical
      e.preventDefault();
      const s = st.current;
      s.target = null; s.vel = 0;
      s.pos += e.deltaX;
      paint();
    };
    vp && vp.addEventListener('wheel', onWheel, { passive: false });
    return () => {
      window.removeEventListener('resize', onResize);
      vp && vp.removeEventListener('wheel', onWheel);
      cancelAnimationFrame(st.current.raf);
      st.current.raf = 0;
    };
  }, [items.length]);

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    const s = st.current;
    s.target = null; s.vel = 0; s.moved = false;
    s.drag = { id: e.pointerId, startX: e.clientX, startPos: s.pos, lastX: e.clientX, lastT: performance.now() };
  };
  const onPointerMove = (e) => {
    const s = st.current, d = s.drag;
    if (!d || d.id !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    if (!s.moved && Math.abs(dx) > 6) {
      s.moved = true;
      viewportRef.current.setPointerCapture(e.pointerId);
      viewportRef.current.classList.add('is-dragging');
    }
    if (!s.moved) return;
    const now = performance.now();
    s.vel = -(e.clientX - d.lastX) / Math.max(1, now - d.lastT) * 16;
    d.lastX = e.clientX; d.lastT = now;
    s.pos = d.startPos - dx;
    paint();
  };
  const onPointerUp = (e) => {
    const s = st.current;
    if (!s.drag || s.drag.id !== e.pointerId) return;
    s.drag = null;
    viewportRef.current.classList.remove('is-dragging');
    if (s.moved) run();
  };
  // Un arrastre no debe abrir la ficha del producto.
  const onClickCapture = (e) => {
    if (st.current.moved) { e.stopPropagation(); e.preventDefault(); st.current.moved = false; }
  };

  const step = (dir) => {
    const s = st.current;
    if (!s.setW) return;
    const cardW = s.setW / items.length;
    const base = s.target !== null ? s.target : s.pos;
    s.vel = 0;
    s.target = Math.round(base / cardW) * cardW + dir * cardW;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { s.pos = s.target; s.target = null; paint(); return; }
    run();
  };

  if (items.length === 0) return null;
  const loop = Array.from({ length: copies }, (_, c) => items.map((p) => ({ p, c }))).flat();
  return (
    <div className="shelf" style={{ '--linea-accent': l.accent }}>
      <div className="shelf-stage">
        <div
          className="shelf-viewport"
          ref={viewportRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onClickCapture={onClickCapture}>
          <div className="shelf-track" ref={trackRef}>
            {loop.map(({ p, c }) => <ProductCard key={`${c}-${p.id}`} p={p} onOpen={onOpen} clone={c > 0} />)}
          </div>
        </div>
        <button className="shelf-arrow shelf-arrow--prev" onClick={() => step(-1)} aria-label="Anterior">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
        </button>
        <button className="shelf-arrow shelf-arrow--next" onClick={() => step(1)} aria-label="Siguiente">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
        </button>
      </div>
    </div>);
}

function Productos({ activeLinea, setActiveLinea, audience, setAudience }) {
  const [query, setQuery] = useStateP('');
  const [cats, setCats] = useStateP({ laptops: true, monitores: true, accesorios: true, docks: true, combo: true, mouse: true, teclado: true });
  const [detailId, setDetailId] = useStateP(null);

  useEffectP(() => {
    document.body.style.overflow = detailId ? 'hidden' : '';
    if (!detailId) return;
    const onKey = (e) => { if (e.key === 'Escape') setDetailId(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [detailId]);

  const toggleCat = (k) => setCats((s) => ({ ...s, [k]: !s[k] }));
  const resetFilters = () => {
    setQuery('');
    setCats({ laptops: true, monitores: true, accesorios: true, docks: true, combo: true, mouse: true, teclado: true });
  };

  const q = query.trim().toLowerCase();
  const matches = (p) => {
    if (!cats[p.catKey]) return false;
    if (q && !`${p.nombre} ${MARCAS[p.marcaKey]} ${p.specs.join(' ')}`.toLowerCase().includes(q)) return false;
    return true;
  };

  const activeItems = PRODUCTS.filter((p) => p.lineaKey === activeLinea && matches(p));
  const totalMatches = PRODUCTS.filter(matches).length;

  const detail = detailId ? PRODUCTS.find((p) => p.id === detailId) : null;
  const related = detail ? PRODUCTS.filter((p) => p.lineaKey === detail.lineaKey && p.id !== detail.id).slice(0, 3) : [];

  const waHref = (p) => `https://wa.me/51920768860?text=${encodeURIComponent(`Hola CUBO 👋, quiero cotizar el ${p.nombre} (S/ ${p.precio.toLocaleString('es-PE')}).`)}`;

  return (
    <section className="products" id="productos">
      <div className="section-eyebrow reveal">CATÁLOGO / {PRODUCTS.length} PRODUCTOS</div>
      <div className="products-head reveal">
        <h2>Menos opciones, <em>mejores decisiones.</em></h2>
        <p>Cinco líneas, cada una pensada para una forma distinta de trabajar. Elige la tuya.</p>
        {audience &&
        <button className="products-audience-tag mono" onClick={() => setAudience(null)}>
          Mostrando para {audience === 'business' ? 'Business' : 'Personal'} <span>✕</span>
        </button>
        }
      </div>

      <div className="linea-tabs reveal">
        {Object.entries(LINEAS).map(([key, l]) => (
          <button
            key={key}
            className={`linea-tab ${activeLinea === key ? 'active' : ''} ${audience && !l.audiences.includes(audience) ? 'linea-tab-muted' : ''}`}
            style={{ '--linea-accent': l.accent }}
            onClick={() => setActiveLinea(key)}>
            <span className="tab-dot"></span>
            {l.name}
          </button>
        ))}
      </div>

      <div className="products-toolbar reveal">
        <div className="products-search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"></circle><path d="m21 21-4.3-4.3"></path></svg>
          <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar por modelo, procesador, marca…" />
        </div>
        <div className="products-cats">
          {Object.entries(CATEGORIAS).map(([key, name]) => (
            <button
              key={key}
              className={`cat-chip ${cats[key] ? 'active' : ''}`}
              onClick={() => toggleCat(key)}>
              {name}
            </button>
          ))}
        </div>
        <button className="products-reset" onClick={resetFilters}>Limpiar</button>
      </div>

      <div className="shelves reveal">
        <LineaShelf lineaKey={activeLinea} items={activeItems} onOpen={setDetailId} />
        {activeItems.length === 0 &&
        <div className="products-empty">
          {totalMatches === 0 ?
          <div>Ningún producto coincide con tu búsqueda en ninguna línea.</div> :
          <div>Ningún producto de {LINEAS[activeLinea].name} coincide con tu búsqueda. Prueba con otra línea o ajusta los filtros.</div>
          }
          <button className="products-reset" onClick={resetFilters}>Limpiar filtros</button>
        </div>
        }
      </div>

      {detail &&
      <div className="detail-overlay" onClick={() => setDetailId(null)}>
        <div className="detail-panel" onClick={(e) => e.stopPropagation()}>
          <button className="detail-close" onClick={() => setDetailId(null)} aria-label="Cerrar">×</button>
          <div className="detail-grid">
            <div className="detail-media">
              <span className="product-linea-label mono">CUBO / {LINEAS[detail.lineaKey].name}</span>
              <ProductMedia p={detail} className="detail-photo" />
            </div>
            <div className="detail-info">
              <div className="detail-meta mono">{MARCAS[detail.marcaKey]} · {CATEGORIAS[detail.catKey]}</div>
              <h3 className="detail-title">{detail.nombre}</h3>
              <p className="detail-desc">{detail.desc} Configurado por CUBO dentro de la línea {LINEAS[detail.lineaKey].name}: garantía oficial en Perú y soporte local.</p>

              <div className="detail-price-box">
                <div>
                  <div className="mono detail-price-label">Precio referencial (incl. IGV)</div>
                  <div className="detail-price">S/ {detail.precio.toLocaleString('es-PE')}</div>
                </div>
                <div className="detail-stock mono">Stock disponible<br /><span className="dot-ok">● Entrega 24–48h</span></div>
              </div>

              <div className="detail-actions">
                <a className="btn btn-primary" href={waHref(detail)} target="_blank" rel="noopener">Cotizar por WhatsApp →</a>
              </div>

              <div className="detail-specs">
                <div className="detail-specs-title mono">Especificaciones</div>
                <div className="detail-specs-table">
                  <div className="detail-spec-row"><span>Procesador / Specs</span><span>{detail.specs.join(' · ')}</span></div>
                  <div className="detail-spec-row"><span>Pantalla</span><span>{detail.pantalla}</span></div>
                  <div className="detail-spec-row"><span>Peso</span><span>{detail.peso}</span></div>
                  <div className="detail-spec-row"><span>Batería</span><span>{detail.bateria}</span></div>
                  <div className="detail-spec-row"><span>Garantía</span><span>Oficial {MARCAS[detail.marcaKey]} Perú</span></div>
                </div>
              </div>

              {related.length > 0 &&
              <div className="detail-related">
                <div className="detail-specs-title mono">También en {LINEAS[detail.lineaKey].name}</div>
                <div className="detail-related-list">
                  {related.map((r) => (
                    <button className="detail-related-item" key={r.id} onClick={() => setDetailId(r.id)}>
                      <span className="detail-related-name">{r.nombre}</span>
                      <span className="detail-related-price mono">S/ {r.precio.toLocaleString('es-PE')}</span>
                    </button>
                  ))}
                </div>
              </div>
              }
            </div>
          </div>
        </div>
      </div>
      }
    </section>);
}

Object.assign(window, { Productos });
