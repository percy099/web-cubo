/* CUBO — Catálogo de productos */
const { useState: useStateP, useEffect: useEffectP } = React;

const LINEAS = {
  essential: { name: 'Essential', desc: 'Lo indispensable, bien hecho.' },
  performance: { name: 'Performance', desc: 'Que el equipo nunca sea el cuello de botella.' },
  gamer: { name: 'Gamer', desc: 'Potencia gráfica para gráficos ultrarrealistas.' },
  designer: { name: 'Designer', desc: 'Color preciso, GPU y memoria para contenido.' },
  programmer: { name: 'Programmer', desc: 'Núcleos, RAM y disco pensados para código.' }
};

const CATEGORIAS = { laptops: 'Laptops', monitores: 'Monitores', accesorios: 'Accesorios', docks: 'Docks' };
const MARCAS = { lenovo: 'Lenovo', dell: 'Dell', logitech: 'Logitech', jabra: 'Jabra' };

const PRODUCTS = [
{ id: 'ideapad-slim-5', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'essential',
  nombre: 'IdeaPad Slim 5', desc: 'Liviana, silenciosa y con batería que aguanta el día completo.',
  specs: ['Ryzen 7', '16GB', '512GB SSD'], precio: 2890, pantalla: '14" FHD IPS', peso: '1.4 kg', bateria: 'Hasta 12 h' },
{ id: 'thinkpad-e14', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'essential',
  nombre: 'ThinkPad E14 Gen 5', desc: 'La entrada corporativa: durable, certificada, sin lujos innecesarios.',
  specs: ['Core i5', '8GB', '256GB SSD'], precio: 2450, pantalla: '14" FHD IPS', peso: '1.6 kg', bateria: 'Hasta 10 h' },
{ id: 'thinkpad-t14', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'performance',
  nombre: 'ThinkPad T14 Gen 5', desc: 'Balance de rendimiento y durabilidad militar MIL-STD-810H.',
  specs: ['Core Ultra 5', '16GB', '512GB SSD'], precio: 4290, pantalla: '14" WUXGA IPS', peso: '1.4 kg', bateria: 'Hasta 14 h', badge: 'Más vendido' },
{ id: 'legion-pro-5i', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'gamer',
  nombre: 'Legion Pro 5i', desc: 'Refrigeración Coldfront, 240Hz y respuesta instantánea para gaming serio.',
  specs: ['Core i9', '16GB', 'RTX 4060'], precio: 7890, pantalla: '16" QHD 240Hz', peso: '2.5 kg', bateria: 'Hasta 6 h' },
{ id: 'legion-5i', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'gamer',
  nombre: 'Legion 5i', desc: 'La puerta de entrada al gaming serio, sin concesiones en gráficos.',
  specs: ['Core i7', '16GB', 'RTX 4050'], precio: 5690, pantalla: '15.6" FHD 165Hz', peso: '2.4 kg', bateria: 'Hasta 6 h' },
{ id: 'yoga-slim-7i-pro', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'designer',
  nombre: 'Yoga Slim 7i Pro', desc: 'Pantalla OLED 2.8K para creativos y editores en movimiento.',
  specs: ['Core Ultra 9', '32GB', '1TB SSD'], precio: 8450, pantalla: '14.5" OLED 2.8K', peso: '1.4 kg', bateria: 'Hasta 10 h', badge: 'Nuevo' },
{ id: 'thinkpad-p16', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'designer',
  nombre: 'ThinkPad P16 Gen 2', desc: 'Workstation móvil certificada para CAD, 3D y video profesional.',
  specs: ['Core i9 HX', '64GB', 'RTX 4000 Ada'], precio: 14890, pantalla: '16" QHD+ IPS', peso: '2.8 kg', bateria: 'Hasta 8 h' },
{ id: 'thinkpad-x1-carbon', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'programmer',
  nombre: 'ThinkPad X1 Carbon Gen 12', desc: 'Ultraligera de negocios en fibra de carbono. Teclado premium para escribir código todo el día.',
  specs: ['Core Ultra 7', '32GB', '1TB SSD'], precio: 7290, pantalla: '14" 2.8K OLED', peso: '1.09 kg', bateria: 'Hasta 15 h', badge: "Editor's pick" },
{ id: 'thinkpad-t14s', catKey: 'laptops', marcaKey: 'lenovo', lineaKey: 'programmer',
  nombre: 'ThinkPad T14s Gen 5', desc: 'Compilaciones rápidas, teclado cómodo y TrackPoint para no soltar las teclas.',
  specs: ['Core Ultra 7', '16GB', '512GB SSD'], precio: 5190, pantalla: '14" WUXGA IPS', peso: '1.2 kg', bateria: 'Hasta 13 h' },
{ id: 'thinkvision-p27', catKey: 'monitores', marcaKey: 'lenovo', lineaKey: 'designer',
  nombre: 'ThinkVision P27h-30', desc: '27" QHD calibrado de fábrica para color-critical work.',
  specs: ['27" QHD', 'USB-C 90W', 'sRGB 99%'], precio: 1190, pantalla: '27" QHD IPS', peso: '5.6 kg', bateria: '—' },
{ id: 'thinkvision-t34', catKey: 'monitores', marcaKey: 'lenovo', lineaKey: 'programmer',
  nombre: 'ThinkVision T34w-30', desc: 'Ultrawide 34" curvo. Un monitor, cero split-screen mental.',
  specs: ['34" WQHD', 'Curvo 1500R', 'KVM'], precio: 2590, pantalla: '34" WQHD VA', peso: '8.9 kg', bateria: '—', badge: 'Nuevo' },
{ id: 'dell-u2723qe', catKey: 'monitores', marcaKey: 'dell', lineaKey: 'designer',
  nombre: 'Dell UltraSharp U2723QE', desc: '27" 4K IPS Black. El estándar de oficinas creativas serias.',
  specs: ['27" 4K', 'USB-C 90W', 'IPS Black'], precio: 2890, pantalla: '27" 4K IPS Black', peso: '6.2 kg', bateria: '—' },
{ id: 'tp-trackpoint-kb', catKey: 'accesorios', marcaKey: 'lenovo', lineaKey: 'programmer',
  nombre: 'ThinkPad TrackPoint Keyboard II', desc: 'Teclado inalámbrico con TrackPoint. Para los que no sueltan las teclas.',
  specs: ['Bluetooth', '2.4GHz', 'Retroiluminado'], precio: 490, pantalla: '—', peso: '0.7 kg', bateria: 'Hasta 4 meses' },
{ id: 'mx-master-3s', catKey: 'accesorios', marcaKey: 'logitech', lineaKey: 'designer',
  nombre: 'Logitech MX Master 3S', desc: 'El mouse silencioso de referencia. 8K DPI, scroll MagSpeed.',
  specs: ['8000 DPI', 'Silencioso', 'Multi-device'], precio: 349, pantalla: '—', peso: '0.14 kg', bateria: 'Hasta 70 días' },
{ id: 'jabra-evolve2-75', catKey: 'accesorios', marcaKey: 'jabra', lineaKey: 'performance',
  nombre: 'Jabra Evolve2 75', desc: 'ANC de nivel oficina. Certificado para Teams y Zoom.',
  specs: ['ANC activo', '36h batería', 'Dual BT'], precio: 890, pantalla: '—', peso: '0.2 kg', bateria: 'Hasta 36 h' },
{ id: 'logi-brio-500', catKey: 'accesorios', marcaKey: 'logitech', lineaKey: 'essential',
  nombre: 'Logitech Brio 500', desc: 'Webcam 1080p con auto-encuadre. Te ves como en tu mejor día.',
  specs: ['1080p', 'Auto-framing', 'USB-C'], precio: 429, pantalla: '—', peso: '0.1 kg', bateria: '—' },
{ id: 'tp-dock-usbc', catKey: 'docks', marcaKey: 'lenovo', lineaKey: 'performance',
  nombre: 'ThinkPad Universal USB-C Dock', desc: 'Un cable, dos monitores 4K, red gigabit y carga 100W.',
  specs: ['USB-C', '100W PD', 'Dual 4K'], precio: 690, pantalla: '—', peso: '0.3 kg', bateria: '—' }
];

function ProductIcon({ catKey }) {
  const stroke = { fill: 'none', stroke: 'var(--gold-text)', strokeWidth: 1.4, strokeLinecap: 'round', strokeLinejoin: 'round' };
  if (catKey === 'monitores') return (
    <svg width="56" height="56" viewBox="0 0 24 24" {...stroke}>
      <rect x="3" y="4" width="18" height="12" rx="1.2" />
      <path d="M9 20h6M12 16v4" />
    </svg>);
  if (catKey === 'accesorios') return (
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

function Productos() {
  const [query, setQuery] = useStateP('');
  const [sort, setSort] = useStateP('relevancia');
  const [linea, setLinea] = useStateP(null);
  const [priceMax, setPriceMax] = useStateP(16000);
  const [cats, setCats] = useStateP({ laptops: true, monitores: true, accesorios: true, docks: true });
  const [marcas, setMarcas] = useStateP({ lenovo: true, dell: true, logitech: true, jabra: true });
  const [detailId, setDetailId] = useStateP(null);

  useEffectP(() => {
    document.body.style.overflow = detailId ? 'hidden' : '';
    if (!detailId) return;
    const onKey = (e) => { if (e.key === 'Escape') setDetailId(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [detailId]);

  const toggleCat = (k) => setCats((s) => ({ ...s, [k]: !s[k] }));
  const toggleMarca = (k) => setMarcas((s) => ({ ...s, [k]: !s[k] }));
  const resetFilters = () => {
    setQuery(''); setLinea(null); setPriceMax(16000);
    setCats({ laptops: true, monitores: true, accesorios: true, docks: true });
    setMarcas({ lenovo: true, dell: true, logitech: true, jabra: true });
  };

  const q = query.trim().toLowerCase();
  let filtered = PRODUCTS.filter((p) => {
    if (!cats[p.catKey]) return false;
    if (!marcas[p.marcaKey]) return false;
    if (p.precio > priceMax) return false;
    if (linea && p.lineaKey !== linea) return false;
    if (q && !`${p.nombre} ${MARCAS[p.marcaKey]} ${p.specs.join(' ')}`.toLowerCase().includes(q)) return false;
    return true;
  });
  if (sort === 'precio-asc') filtered = [...filtered].sort((a, b) => a.precio - b.precio);
  if (sort === 'precio-desc') filtered = [...filtered].sort((a, b) => b.precio - a.precio);
  if (sort === 'nombre') filtered = [...filtered].sort((a, b) => a.nombre.localeCompare(b.nombre));

  const catCount = (k) => PRODUCTS.filter((p) => p.catKey === k).length;
  const marcaCount = (k) => PRODUCTS.filter((p) => p.marcaKey === k).length;
  const lineaCount = (k) => PRODUCTS.filter((p) => p.lineaKey === k).length;

  const detail = detailId ? PRODUCTS.find((p) => p.id === detailId) : null;
  const related = detail ? PRODUCTS.filter((p) => p.lineaKey === detail.lineaKey && p.id !== detail.id).slice(0, 3) : [];

  const waHref = (p) => `https://wa.me/51920768860?text=${encodeURIComponent(`Hola CUBO 👋, quiero cotizar el ${p.nombre} (S/ ${p.precio.toLocaleString('es-PE')}).`)}`;

  return (
    <section className="products" id="productos">
      <div className="section-eyebrow reveal">CATÁLOGO / {PRODUCTS.length} PRODUCTOS</div>
      <div className="products-head reveal">
        <h2>Equipos elegidos, <em>no acumulados.</em></h2>
        <p>Menos opciones, mejores decisiones. Cada equipo aquí pasó por un filtro antes de llegar a ti.</p>
      </div>

      <div className="products-lineas reveal">
        {Object.entries(LINEAS).map(([key, l]) => (
          <button
            key={key}
            className={`linea-chip ${linea === key ? 'active' : ''}`}
            onClick={() => setLinea(linea === key ? null : key)}>
            <span className="linea-chip-name">{l.name}</span>
            <span className="linea-chip-count mono">{lineaCount(key)}</span>
          </button>
        ))}
      </div>

      <div className="products-toolbar reveal">
        <div className="products-search">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="7"></circle><path d="m21 21-4.3-4.3"></path></svg>
          <input type="text" value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Buscar por modelo, procesador, marca…" />
        </div>
        <select className="products-sort" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="relevancia">Ordenar: Relevancia</option>
          <option value="precio-asc">Precio: menor a mayor</option>
          <option value="precio-desc">Precio: mayor a menor</option>
          <option value="nombre">Nombre A–Z</option>
        </select>
      </div>

      <div className="products-layout reveal">
        <aside className="products-filters">
          <div className="products-filters-title mono">Filtros</div>

          <div className="filter-group">
            <div className="filter-group-title">Categoría</div>
            {Object.entries(CATEGORIAS).map(([key, name]) => (
              <label className="filter-row" key={key}>
                <input type="checkbox" checked={cats[key]} onChange={() => toggleCat(key)} />
                <span className="filter-row-name">{name}</span>
                <span className="filter-row-count mono">{catCount(key)}</span>
              </label>
            ))}
          </div>

          <div className="filter-group">
            <div className="filter-group-title">Marca</div>
            {Object.entries(MARCAS).map(([key, name]) => (
              <label className="filter-row" key={key}>
                <input type="checkbox" checked={marcas[key]} onChange={() => toggleMarca(key)} />
                <span className="filter-row-name">{name}</span>
                <span className="filter-row-count mono">{marcaCount(key)}</span>
              </label>
            ))}
          </div>

          <div className="filter-group">
            <div className="filter-group-title">Precio máximo</div>
            <div className="price-range-value mono">S/ {priceMax.toLocaleString('es-PE')}</div>
            <input type="range" min="0" max="16000" step="500" value={priceMax} onChange={(e) => setPriceMax(parseInt(e.target.value, 10))} />
          </div>

          <button className="reset-filters-btn" onClick={resetFilters}>Limpiar filtros</button>
        </aside>

        <div className="products-results">
          <div className="products-count mono">Mostrando {filtered.length} de {PRODUCTS.length}</div>

          {filtered.length > 0 ?
          <div className="products-grid">
            {filtered.map((p) => (
              <div className="product-card" key={p.id} onClick={() => setDetailId(p.id)}>
                <div className="product-media">
                  <span className="product-cat-label mono">{CATEGORIAS[p.catKey]}</span>
                  {p.badge && <span className="product-badge">{p.badge}</span>}
                  <ProductIcon catKey={p.catKey} />
                  <span className="product-linea-label mono">CUBO / {LINEAS[p.lineaKey].name}</span>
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
              </div>
            ))}
          </div> :
          <div className="products-empty">
            <div>Ningún producto coincide con tus filtros.</div>
            <button className="reset-filters-btn" onClick={resetFilters}>Limpiar filtros</button>
          </div>
          }
        </div>
      </div>

      {detail &&
      <div className="detail-overlay" onClick={() => setDetailId(null)}>
        <div className="detail-panel" onClick={(e) => e.stopPropagation()}>
          <button className="detail-close" onClick={() => setDetailId(null)} aria-label="Cerrar">×</button>
          <div className="detail-grid">
            <div className="detail-media">
              <span className="product-linea-label mono">CUBO / {LINEAS[detail.lineaKey].name}</span>
              <ProductIcon catKey={detail.catKey} />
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
