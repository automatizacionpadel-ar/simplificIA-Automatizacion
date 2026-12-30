import React, { useEffect, useRef, useState } from "react";
import { buildWhatsAppLink, WHATSAPP_MESSAGES } from "./whatsapp";
import { SiteIcon, type SiteIconProps } from "./SiteIcon";
import { SystemPricing } from "./SystemPricing";
import "./system-landing.css";

type IconName =
  | "arrow"
  | "check"
  | "box"
  | "grid"
  | "receipt"
  | "wallet"
  | "layers"
  | "spark"
  | "route"
  | "plus"
  | "menu"
  | "close"
  | "chevron"
  | "clock"
  | "link";

function Icon({ className = "", ...props }: SiteIconProps) {
  return <SiteIcon {...props} className={`s-icon ${className}`} />;
}

function Brand({ onClick }: { onClick?: () => void }) {
  return (
    <a
      className="s-brand"
      href="/#"
      aria-label="Simplificia, inicio"
      onClick={onClick}
    >
      <img src="/img/logo.png" alt="Simplificia" width="185" height="32" />
    </a>
  );
}

const navLinks = [
  { id: "soluciones", label: "Qué resolvemos" },
  { id: "logistica", label: "Caso logística" },
  { id: "proceso", label: "Cómo trabajamos" },
  { id: "inversion", label: "Inversión" },
];

function Header() {
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    };
    document.addEventListener("keydown", close);
    return () => document.removeEventListener("keydown", close);
  }, [open]);
  return (
    <header className="s-header">
      <div className="s-container s-header-inner">
        <Brand onClick={() => setOpen(false)} />
        <nav className="s-desktop-nav" aria-label="Navegación principal">
          {navLinks.map((link) => (
            <a key={link.id} href={`#${link.id}`}>
              {link.label}
            </a>
          ))}
        </nav>
        <a className="s-nav-cta" href="#contacto">
          Hablemos de tu proyecto <Icon name="chat" />
        </a>
        <button
          ref={menuButton}
          className="s-menu-button"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-controls="s-mobile-menu"
          aria-expanded={open}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </div>
      {open && (
        <nav
          id="s-mobile-menu"
          className="s-mobile-nav"
          aria-label="Navegación móvil"
        >
          {[
            ...navLinks,
            { id: "contacto", label: "Hablemos de tu proyecto" },
          ].map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              onClick={() => setOpen(false)}
            >
              {link.label}
              <Icon name="arrow" />
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}

function HeroVisual() {
  return (
    <div
      className="s-hero-visual"
      aria-label="Ilustración de presupuestos, trabajos y cobros conectados en un sistema"
    >
      <div className="s-orbit s-orbit-one" />
      <div className="s-orbit s-orbit-two" />
      <div className="s-visual-caption">
        <span className="s-live-dot" /> ASÍ SE VE TENER EL CONTROL
      </div>
      <div className="s-workspace">
        <div className="s-workspace-bar">
          <div className="s-window-dots">
            <i />
            <i />
            <i />
          </div>
          <span>Tu empresa / Tu sistema</span>
          <Icon name="grid" />
        </div>
        <div className="s-workspace-body">
          <div className="s-workspace-title">
            <div>
              <small>TODO EN SU LUGAR</small>
              <h3>
                Hola, equipo <Icon name="wave" />
              </h3>
            </div>
            <span className="s-workspace-avatar">TE</span>
          </div>
          <div className="s-mini-metrics">
            <div>
              <span>Presupuestos</span>
              <strong>
                12 <small>en seguimiento</small>
              </strong>
              <div className="s-meter">
                <i />
              </div>
            </div>
            <div>
              <span>Trabajos</span>
              <strong>
                08 <small>en marcha</small>
              </strong>
              <div className="s-meter s-blue">
                <i />
              </div>
            </div>
          </div>
          <div className="s-workspace-label">
            <span>El trabajo sigue su curso</span>
            <span>Estado</span>
          </div>
          {[
            {
              icon: "receipt" as const,
              title: "Presupuesto aprobado",
              sub: "Del pedido a la acción",
              state: "Listo",
              color: "green",
            },
            {
              icon: "route" as const,
              title: "Trabajo asignado",
              sub: "Cada tarea, con su responsable",
              state: "En curso",
              color: "blue",
            },
            {
              icon: "wallet" as const,
              title: "Cobro registrado",
              sub: "Toda la información conectada",
              state: "Pagado",
              color: "coral",
            },
          ].map((item) => (
            <div className="s-workspace-row" key={item.title}>
              <span className={`s-icon-tile ${item.color}`}>
                <Icon name={item.icon} />
              </span>
              <div>
                <strong>{item.title}</strong>
                <small>{item.sub}</small>
              </div>
              <span className={`s-status ${item.color}`}>{item.state}</span>
            </div>
          ))}
          <div className="s-workspace-bottom">
            <span>
              <Icon name="link" /> Un solo lugar. Todo conectado.
            </span>
            <span>Vista ilustrativa</span>
          </div>
        </div>
      </div>
      <div className="s-float-note s-note-top">
        <span className="s-note-check">
          <Icon name="check" />
        </span>
        <div>
          <strong>Menos tareas manuales.</strong>
          <span>Más tiempo para avanzar.</span>
        </div>
      </div>
      <div className="s-float-note s-note-bottom">
        <Icon name="spark" />
        <span>Hecho a tu medida.</span>
        <Icon className="s-note-star" name="layers" />
      </div>
      <div className="s-visual-coordinate">01 / ORDENÁ · CONECTÁ · AVANZÁ</div>
    </div>
  );
}

const solutions: {
  number: string;
  icon: IconName;
  title: string;
  text: string;
  tags: string[];
  color: string;
}[] = [
  {
    number: "01",
    icon: "receipt",
    title: "Del presupuesto al sí.",
    text: "Centralizá consultas, prepará presupuestos y seguí cada oportunidad sin perder el hilo.",
    tags: ["Clientes", "Presupuestos", "Seguimiento"],
    color: "green",
  },
  {
    number: "02",
    icon: "route",
    title: "Cada trabajo, en orden.",
    text: "Coordiná tareas, personas y fechas. Conocé qué está en marcha, quién lo hace y qué falta.",
    tags: ["Órdenes de trabajo", "Agenda", "Equipos"],
    color: "blue",
  },
  {
    number: "03",
    icon: "wallet",
    title: "Los números, claros.",
    text: "Organizá tarifas, liquidaciones y pagos para saber qué tenés por cobrar y qué ya ingresó.",
    tags: ["Liquidaciones", "Cobros", "Reportes"],
    color: "coral",
  },
  {
    number: "04",
    icon: "layers",
    title: "Todo mejor conectado.",
    text: "Conectá las herramientas que usás y automatizá pasos repetitivos de tu operación.",
    tags: ["Integraciones", "Automatización", "Datos"],
    color: "green",
  },
];

type DemoTab = "envios" | "liquidaciones" | "pagos";
const demoTabs: { id: DemoTab; label: string; icon: IconName }[] = [
  { id: "envios", label: "Envíos", icon: "box" },
  { id: "liquidaciones", label: "Liquidaciones", icon: "receipt" },
  { id: "pagos", label: "Pagos", icon: "wallet" },
];
const demoViews = {
  envios: {
    title: "Cada envío, en su lugar.",
    description: "Cantidades y tarifas por zona para preparar tu liquidación.",
    metric: "54",
    metricLabel: "Envíos registrados",
    headers: ["Zona", "Envíos", "Tarifa", "Subtotal"],
    rows: [
      ["CABA", "18", "$ 2.500", "$ 45.000"],
      ["GBA 1", "24", "$ 3.200", "$ 76.800"],
      ["GBA 2", "12", "$ 4.100", "$ 49.200"],
    ],
    total: "Total por liquidar",
    state: "Por liquidar",
  },
  liquidaciones: {
    title: "De los envíos al cobro.",
    description: "Un resumen por empresa, con cantidades e importes claros.",
    metric: "01",
    metricLabel: "Liquidación preparada",
    headers: ["Empresa", "Período", "Envíos", "Importe"],
    rows: [["Comercio de ejemplo", "01–07 dic.", "54", "$ 171.000"]],
    total: "Total de la liquidación",
    state: "Pendiente",
  },
  pagos: {
    title: "Sabé qué falta cobrar.",
    description: "El pago registrado queda en el historial de la empresa.",
    metric: "$ 171.000",
    metricLabel: "Pago de ejemplo registrado",
    headers: ["Empresa", "Fecha de pago", "Estado", "Importe"],
    rows: [["Comercio de ejemplo", "08 dic.", "Pagado", "$ 171.000"]],
    total: "Total registrado",
    state: "Pagado",
  },
};

function LogisticsDemo() {
  const [tab, setTab] = useState<DemoTab>("envios");
  const view = demoViews[tab];
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    let next = index;
    if (event.key === "ArrowRight") next = (index + 1) % demoTabs.length;
    else if (event.key === "ArrowLeft")
      next = (index + demoTabs.length - 1) % demoTabs.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = demoTabs.length - 1;
    else return;
    event.preventDefault();
    setTab(demoTabs[next].id);
    tabRefs.current[next]?.focus();
  };
  return (
    <div className="s-logistics-demo">
      <div className="s-demo-topbar">
        <span>
          <Icon name="box" />
          <strong>Logística</strong>
          <span className="s-demo-location">Buenos Aires</span>
        </span>
        <span className="s-demo-label">
          <span /> DEMOSTRACIÓN
        </span>
      </div>
      <div className="s-demo-layout">
        <div className="s-demo-sidebar">
          <span className="s-demo-sidebar-label">TU OPERACIÓN</span>
          <div role="tablist" aria-label="Explorar el sistema de logística">
            {demoTabs.map((item, index) => (
              <button
                key={item.id}
                ref={(element) => {
                  tabRefs.current[index] = element;
                }}
                role="tab"
                id={`tab-${item.id}`}
                aria-selected={tab === item.id}
                aria-controls="logistics-panel"
                tabIndex={tab === item.id ? 0 : -1}
                onKeyDown={(event) => onKeyDown(event, index)}
                onClick={() => setTab(item.id)}
              >
                <Icon name={item.icon} />
                {item.label}
                <Icon name="chevron" />
              </button>
            ))}
          </div>
          <div className="s-demo-sidebar-bottom">
            <span className="s-mini-logo">s.</span>
            <span>
              Un sistema de
              <br />
              <strong>Simplificia</strong>
            </span>
          </div>
        </div>
        <div
          id="logistics-panel"
          role="tabpanel"
          aria-labelledby={`tab-${tab}`}
          tabIndex={0}
          className="s-demo-content"
        >
          <div className="s-demo-heading">
            <div>
              <span className="s-demo-eyebrow">
                VISTA DE EJEMPLO / 0
                {demoTabs.findIndex((item) => item.id === tab) + 1}
              </span>
              <h3>{view.title}</h3>
            </div>
            <span className="s-demo-period">
              <Icon name="clock" /> Diciembre
            </span>
          </div>
          <p className="s-demo-description">{view.description}</p>
          <div className="s-demo-metrics">
            <div>
              <span>{view.metricLabel}</span>
              <strong>{view.metric}</strong>
            </div>
            <div>
              <span>{view.total}</span>
              <strong>
                $ 171.000<small>ARS</small>
              </strong>
            </div>
            <div className="s-demo-state">
              <span>Estado</span>
              <strong>
                <i />
                {view.state}
              </strong>
            </div>
          </div>
          <div className="s-demo-table-heading">
            <strong>
              {tab === "envios"
                ? "Desglose por zona"
                : tab === "liquidaciones"
                  ? "Liquidación por empresa"
                  : "Historial de pagos"}
            </strong>
            <span>Comercio de ejemplo</span>
          </div>
          <div className="s-table-scroll">
            <table>
              <caption className="s-sr-only">
                {view.title} Datos ficticios en pesos argentinos.
              </caption>
              <thead>
                <tr>
                  {view.headers.map((header) => (
                    <th scope="col" key={header}>
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {view.rows.map((row, i) => (
                  <tr key={i}>
                    {row.map((value, j) => (
                      <td key={j}>
                        {j === 0 && (
                          <span className={`s-table-mark s-table-mark-${i}`} />
                        )}
                        {value === "Pagado" ? (
                          <span className="s-paid">
                            <Icon name="check" /> Pagado
                          </span>
                        ) : (
                          value
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="s-demo-total">
            <span>{view.total}</span>
            <strong>
              $ 171.000 <small>ARS</small>
            </strong>
          </div>
          <div className="s-demo-disclaimer">
            <span className="s-live-dot" /> Explorá las pestañas para recorrer
            el proceso. Datos ficticios.
          </div>
        </div>
      </div>
    </div>
  );
}

function ContactForm() {
  const [preparedLink, setPreparedLink] = useState("");
  function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const message = `Hola, soy ${String(data.get("nombre")).trim()} de ${String(data.get("empresa")).trim()}. Quiero consultar por un sistema a medida.\n\nNecesitamos resolver: ${String(data.get("problema")).trim()}`;
    const url = buildWhatsAppLink(message);
    setPreparedLink(url);
    window.open(url, "_blank", "noopener,noreferrer");
  }
  return (
    <form
      className="s-contact-form"
      onSubmit={submit}
      onChange={() => {
        if (preparedLink) setPreparedLink("");
      }}
    >
      <div className="s-form-row">
        <label htmlFor="contact-name">
          Tu nombre
          <input
            id="contact-name"
            name="nombre"
            autoComplete="name"
            placeholder="¿Cómo te llamás?"
            required
            maxLength={100}
            pattern=".*\S.*"
          />
        </label>
        <label htmlFor="contact-company">
          Tu empresa
          <input
            id="contact-company"
            name="empresa"
            autoComplete="organization"
            placeholder="Nombre de tu empresa"
            required
            maxLength={150}
            pattern=".*\S.*"
          />
        </label>
      </div>
      <label htmlFor="contact-problem">
        ¿Qué te gustaría simplificar?
        <textarea
          id="contact-problem"
          name="problema"
          rows={3}
          placeholder="Por ejemplo: hoy preparamos todos los presupuestos a mano y nos cuesta hacerles seguimiento…"
          required
          minLength={10}
          maxLength={2000}
        />
      </label>
      <button className="s-button s-button-green" type="submit">
        Continuar por WhatsApp <Icon name="whatsapp" />
      </button>
      <p className="s-form-note">
        Se abrirá WhatsApp con tu consulta preparada. Vos decidís cuándo
        enviarla.
      </p>
      {preparedLink && (
        <p className="s-form-feedback" role="status">
          Tu consulta está preparada. Si WhatsApp no se abrió,{" "}
          <a href={preparedLink} target="_blank" rel="noopener noreferrer">
            abrilo desde acá <Icon name="arrow" />
          </a>
          .
        </p>
      )}
    </form>
  );
}

const faqs = [
  {
    question: "¿Desarrollan sistemas para empresas de toda Argentina?",
    answer:
      "Sí. Trabajamos de forma remota con empresas de Argentina. Desarrollamos sistemas web a medida para gestionar presupuestos, trabajos, clientes y cobros, y evaluamos las integraciones que necesita cada operación.",
  },
  {
    question: "¿Trabajan con empresas de cualquier rubro?",
    answer:
      "Podemos evaluar procesos de distintos rubros. Primero conversamos para entender qué necesitás, si un sistema a medida tiene sentido y qué alcance podemos cubrir. Logística es uno de los ejemplos que ya construimos.",
  },
  {
    question: "¿Tengo que cambiar todas mis herramientas?",
    answer:
      "Partimos de cómo trabajás hoy. Revisamos qué conviene conservar, qué podemos conectar y qué necesita una solución propia. Las integraciones se definen según las posibilidades de cada herramienta.",
  },
  {
    question: "¿Cuánto cuesta y cuánto tarda un sistema?",
    answer:
      "Depende del proceso, las funciones y las integraciones. Antes de empezar acordamos una primera versión, su precio y sus plazos. El mantenimiento, el soporte y las nuevas funciones se definen por separado.",
  },
  {
    question: "¿Qué pasa después de la entrega?",
    answer:
      "Acordamos cómo acompañar la puesta en marcha, el soporte y el mantenimiento. El sistema puede crecer por etapas, sumando funciones según las necesidades reales de tu equipo.",
  },
];

export function SystemLanding() {
  return (
    <div className="system-site">
      <a className="s-skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Header />
      <main id="contenido">
        <section className="s-hero" aria-labelledby="hero-title">
          <div className="s-container s-hero-grid">
            <div className="s-hero-copy">
              <div className="s-eyebrow">
                <span className="s-live-dot" /> SISTEMAS A MEDIDA PARA EMPRESAS
                · ARGENTINA
              </div>
              <h1 id="hero-title">
                Tu forma de
                <br />
                trabajar.
                <br />
                <span>
                  Tu propio
                  <br className="s-desktop-break" /> sistema.
                </span>
                <Icon className="s-title-spark" name="spark" />
              </h1>
              <p>
                Desarrollamos sistemas a medida para empresas en Argentina.
                Conectamos presupuestos, trabajos, clientes y cobros según tu
                forma de trabajar.
              </p>
              <div className="s-hero-actions">
                <a className="s-button s-button-green" href="#contacto">
                  Contanos qué necesitás <Icon name="arrow" />
                </a>
                <a className="s-text-link" href="#logistica">
                  Mirá lo que hacemos <Icon name="arrow" />
                </a>
              </div>
              <div className="s-hero-footnote">
                <span />
                <span>Entendemos tu operación. Después, construimos.</span>
              </div>
            </div>
            <HeroVisual />
          </div>
          <div className="s-container s-hero-bottom">
            <span>MENOS VUELTAS. MÁS CONTROL.</span>
            <a href="#soluciones">
              Descubrí cómo <span>↓</span>
            </a>
          </div>
        </section>

        <div className="s-manifesto-strip" aria-label="Nuestra propuesta">
          <div className="s-container">
            <span>Diseñado para tu equipo</span>
            <Icon name="spark" />
            <span>Conectado a tu operación</span>
            <Icon name="spark" />
            <span>Listo para crecer con vos</span>
            <Icon name="spark" />
          </div>
        </div>

        <section id="soluciones" className="s-section s-solutions">
          <div className="s-container">
            <div className="s-section-top">
              <span className="s-section-kicker">
                <span>01</span> QUÉ RESOLVEMOS
              </span>
              <span className="s-section-aside">
                EL SISTEMA SE ADAPTA A VOS.
              </span>
            </div>
            <div className="s-section-intro">
              <h2>
                Tu operación creció.
                <br />
                <span>El desorden no tiene por qué.</span>
              </h2>
              <p>
                Si tu día se va entre planillas, mensajes y tareas repetidas,
                hay una forma más simple de trabajar. Empezamos por lo que hoy
                te frena.
              </p>
            </div>
            <div className="s-solutions-grid">
              {solutions.map((solution) => (
                <article
                  className={`s-solution-card s-solution-${solution.color}`}
                  key={solution.number}
                >
                  <div className="s-card-top">
                    <span className={`s-icon-tile ${solution.color}`}>
                      <Icon name={solution.icon} />
                    </span>
                    <span>{solution.number} /</span>
                  </div>
                  <h3>{solution.title}</h3>
                  <p>{solution.text}</p>
                  <div className="s-card-topics">
                    {solution.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
            <div className="s-fit-line">
              <Icon name="link" />
              <p>
                Distintos rubros. Procesos propios.{" "}
                <strong>Un sistema que encaje con los tuyos.</strong>
              </p>
              <a
                href="#contacto"
                aria-label="Contanos sobre los procesos de tu empresa"
              >
                <Icon name="arrow" />
              </a>
            </div>
          </div>
        </section>

        <section id="logistica" className="s-section s-case">
          <div className="s-container">
            <div className="s-section-top">
              <span className="s-section-kicker">
                <span>02</span> DE LA IDEA AL SISTEMA
              </span>
              <span className="s-case-label">
                <span className="s-live-dot" /> PRIMER CASO · LOGÍSTICA
              </span>
            </div>
            <div className="s-case-intro">
              <h2>
                Muchos envíos.
                <br />
                <span>Cuentas claras.</span>
              </h2>
              <div>
                <p>
                  Un sistema que construimos para organizar envíos, aplicar
                  tarifas por empresa y zona, preparar liquidaciones y registrar
                  pagos.
                </p>
                <a href="#demo-logistica" className="s-text-link">
                  Recorré el ejemplo <span>↓</span>
                </a>
              </div>
            </div>
            <div className="s-case-flow">
              <span>
                <b>01</b> Registrá envíos
              </span>
              <Icon name="arrow" />
              <span>
                <b>02</b> Prepará liquidaciones
              </span>
              <Icon name="arrow" />
              <span>
                <b>03</b> Registrá los pagos
              </span>
            </div>
            <div id="demo-logistica">
              <LogisticsDemo />
            </div>
            <div className="s-case-details">
              <div>
                <Icon name="box" />
                <h3>Carga flexible</h3>
                <p>
                  Registro individual, planillas y lectura de etiquetas con
                  revisión antes de confirmar.
                </p>
              </div>
              <div>
                <Icon name="receipt" />
                <h3>Tarifas y liquidaciones</h3>
                <p>
                  Precios por empresa y zona, con cantidades, períodos y
                  desglose de cada cobro.
                </p>
              </div>
              <div>
                <Icon name="wallet" />
                <h3>Seguimiento de pagos</h3>
                <p>
                  Comprobantes para compartir por WhatsApp e historial de lo
                  pendiente y lo pagado.
                </p>
              </div>
            </div>
            <div className="s-case-footer">
              <p>
                Esta es una vista ilustrativa del sistema construido, con datos
                ficticios.
              </p>
              <a
                href={buildWhatsAppLink(WHATSAPP_MESSAGES.logistica)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Quiero algo así para mi empresa <Icon name="arrow" />
              </a>
            </div>
          </div>
        </section>

        <section id="proceso" className="s-section s-process">
          <div className="s-container">
            <div className="s-section-top">
              <span className="s-section-kicker">
                <span>03</span> CÓMO TRABAJAMOS
              </span>
              <span className="s-section-aside">
                DE TU DÍA A DÍA, A TU SISTEMA.
              </span>
            </div>
            <div className="s-process-intro">
              <h2>
                Primero entendemos.
                <br />
                <span>Después construimos.</span>
              </h2>
              <p>
                No necesitás llegar con una lista de funciones. Contanos cómo
                trabajás y dónde se complica.
              </p>
            </div>
            <div className="s-process-grid">
              {[
                {
                  title: "Nos metemos en tu operación.",
                  text: "Conversamos con vos, recorremos el proceso y encontramos qué vale la pena simplificar.",
                  tag: "ESCUCHAR",
                  icon: "route" as const,
                },
                {
                  title: "Definimos un primer paso.",
                  text: "Acordamos una primera versión útil, con funciones, precio y plazos claros antes de empezar.",
                  tag: "ENFOCAR",
                  icon: "layers" as const,
                },
                {
                  title: "Lo hacemos funcionar con vos.",
                  text: "Construimos, probamos con tu equipo y acompañamos la puesta en marcha. Después, crecemos por etapas.",
                  tag: "CONSTRUIR",
                  icon: "spark" as const,
                },
              ].map((step, index) => (
                <article key={step.tag}>
                  <div className="s-step-top">
                    <span>0{index + 1}</span>
                    <Icon name={step.icon} />
                  </div>
                  <span className="s-step-tag">{step.tag}</span>
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <SystemPricing />

        <section className="s-section s-faq">
          <div className="s-container s-faq-grid">
            <div>
              <span className="s-section-kicker">
                <span>05</span> ANTES DE EMPEZAR
              </span>
              <h2>
                Hablemos
                <br />
                <span>sin vueltas.</span>
              </h2>
              <p>Algunas respuestas para dar el primer paso.</p>
            </div>
            <div className="s-faq-list">
              {faqs.map((faq, index) => (
                <details key={faq.question}>
                  <summary>
                    <span className="s-faq-number">0{index + 1}</span>
                    <span>{faq.question}</span>
                    <Icon name="plus" />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section id="contacto" className="s-contact">
          <div className="s-container s-contact-grid">
            <div className="s-contact-copy">
              <span className="s-section-kicker">
                <span>06</span> EMPECEMOS POR UNA CHARLA
              </span>
              <h2>
                ¿Qué te gustaría
                <br />
                <span>simplificar?</span>
                <Icon name="spark" />
              </h2>
              <p>
                Contanos qué parte de tu operación te está quitando tiempo.
                Veamos cómo podemos ayudarte.
              </p>
              <a href="mailto:info@simplificia.com.ar">
                info@simplificia.com.ar <Icon name="arrow" />
              </a>
            </div>
            <ContactForm />
          </div>
        </section>
      </main>
      <footer className="s-footer">
        <div className="s-container">
          <div className="s-footer-main">
            <div>
              <Brand />
              <p>
                Desarrollo de sistemas a medida
                <br />
                para empresas en Argentina.
              </p>
            </div>
            <div className="s-footer-links">
              <a href="#soluciones">Qué resolvemos</a>
              <a href="#logistica">Caso logística</a>
              <a href="#proceso">Cómo trabajamos</a>
              <a href="#inversion">Inversión</a>
              <a href="#contacto">Hablemos</a>
            </div>
            <div className="s-footer-other">
              <span>TAMBIÉN EN SIMPLIFICIA</span>
              <a href="/fidelizacion">
                Tarjetas de fidelización <Icon name="arrow" />
              </a>
              <a
                href="https://fidelizacion.simplificia.com.ar"
                target="_blank"
                rel="noopener noreferrer"
              >
                Acceso a fidelización <Icon name="arrow" />
              </a>
            </div>
          </div>
          <div className="s-footer-bottom">
            <span>
              © {new Date().getFullYear()} Simplificia · Hecho en Argentina.
            </span>
            <a
              href="https://www.instagram.com/simplificia.ar"
              target="_blank"
              rel="noopener noreferrer"
            >
              Instagram <Icon name="arrow" />
            </a>
            <span>
              MENOS VUELTAS. MÁS POSIBILIDADES.{" "}
              <span className="s-footer-dot" />
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
