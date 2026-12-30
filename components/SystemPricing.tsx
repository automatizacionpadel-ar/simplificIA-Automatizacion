import { SiteIcon } from "./SiteIcon";
import { buildWhatsAppLink } from "./whatsapp";
import "./system-pricing.css";

export const projectOptions = [
  {
    id: "proceso",
    audience: "microempresas",
    title: "Un proceso en orden",
    price: "1.200–3.000",
    timeframe: "2–4 semanas",
    description:
      "Para organizar una tarea concreta que hoy depende de planillas, mensajes o trabajo manual.",
    features: [
      "Un proceso principal, como presupuestos, pedidos o seguimiento de clientes.",
      "Registro y consulta de la información necesaria.",
      "Acceso de usuarios y permisos básicos.",
      "Búsqueda, filtros y un resumen operativo.",
      "Puesta en marcha y capacitación inicial.",
    ],
    example: "Registrar clientes, preparar presupuestos y seguir sus estados.",
    cta: "Hablemos de este proyecto",
    color: "green",
  },
  {
    id: "operacion",
    audience: "pequeñas empresas",
    title: "Tu operación conectada",
    price: "2.000–4.500",
    timeframe: "3–6 semanas",
    description:
      "Para conectar las etapas del trabajo y darle a tu equipo una visión compartida.",
    features: [
      "Clientes y presupuestos.",
      "Órdenes de trabajo, responsables y estados.",
      "Agenda y seguimiento de pendientes.",
      "Registro de cobros y pagos.",
      "Roles de usuario y reportes básicos.",
      "Puesta en marcha y capacitación inicial.",
    ],
    example:
      "Seguir un servicio desde el presupuesto hasta la visita del técnico y el cobro.",
    cta: "Quiero organizar mi operación",
    color: "blue",
  },
  {
    id: "gestion",
    audience: "empresas medianas",
    title: "Gestión por etapas",
    price: "4.500–9.000",
    timeframe: "6–10 semanas",
    description:
      "Para coordinar un circuito de trabajo que involucra varias personas, áreas o sucursales.",
    features: [
      "Módulos conectados para el circuito acordado.",
      "Roles y permisos por responsabilidad.",
      "Aprobaciones y reglas propias del negocio.",
      "Historial de cambios y trazabilidad.",
      "Reportes para seguimiento y control.",
      "Implementación gradual y capacitación del equipo.",
    ],
    example:
      "Conectar solicitudes, presupuestos, ejecución y cobros entre varias áreas.",
    cta: "Conversemos sobre mi empresa",
    color: "coral",
  },
];

export function SystemPricing() {
  return (
    <section
      id="inversion"
      className="s-section s-pricing"
      aria-labelledby="pricing-title"
      aria-describedby="pricing-description pricing-terms"
    >
      <div className="s-container">
        <div className="s-section-top">
          <span className="s-section-kicker">
            <span>04</span> INVERSIÓN ORIENTATIVA
          </span>
          <span className="s-section-aside">
            UN ALCANCE CLARO PARA EMPEZAR.
          </span>
        </div>
        <div className="s-section-intro">
          <h2 id="pricing-title">
            Un punto de partida
            <br />
            <span>para tu sistema.</span>
          </h2>
          <p id="pricing-description">
            Cada empresa trabaja distinto. Estos ejemplos te ayudan a estimar la
            inversión y el tiempo para empezar. El alcance final lo definimos
            juntos.
          </p>
        </div>
        <p className="s-pricing-guidance">
          El tipo de empresa es una sugerencia. Podemos empezar por un proceso
          puntual en una empresa de cualquier tamaño.
        </p>

        <div className="s-pricing-grid">
          {projectOptions.map((option) => (
            <article
              className={`s-pricing-card s-pricing-${option.color}`}
              key={option.id}
              aria-labelledby={`pricing-${option.id}-title`}
            >
              <div className="s-pricing-card-header">
                <p className="s-pricing-audience">
                  Sugerido para <strong>{option.audience}</strong>
                </p>
                <h3 id={`pricing-${option.id}-title`}>{option.title}</h3>
                <p className="s-pricing-description">{option.description}</p>
              </div>

              <div className="s-pricing-investment">
                <span>Inversión inicial estimada</span>
                <p className="s-pricing-price">
                  <span>USD</span> <strong>{option.price}</strong>
                </p>
                <p className="s-pricing-time">
                  <SiteIcon name="clock" className="s-icon" />
                  Tiempo estimado: <strong>{option.timeframe}</strong>
                </p>
              </div>

              <ul
                className="s-pricing-features"
                aria-label="Alcance orientativo"
              >
                {option.features.map((feature) => (
                  <li key={feature}>
                    <SiteIcon name="check" className="s-icon" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="s-pricing-example">
                <span>UN EJEMPLO</span>
                <p>{option.example}</p>
              </div>
              <a
                className="s-button s-pricing-cta"
                href={buildWhatsAppLink(
                  `Hola, vi la opción «${option.title}» en la web de Simplificia (USD ${option.price}, ${option.timeframe}) y quiero consultar por un sistema para mi empresa.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${option.cta}: ${option.title}, por WhatsApp`}
              >
                {option.cta}
                <SiteIcon name="arrow" className="s-icon" />
              </a>
            </article>
          ))}
        </div>

        <p id="pricing-terms" className="s-pricing-terms">
          <strong>Valores orientativos en USD.</strong> El presupuesto final
          depende de las funciones, las reglas del negocio y los datos que haya
          que migrar. Integraciones, infraestructura, servicios externos y
          mantenimiento se presupuestan según cada caso. La propuesta detalla
          impuestos y condiciones de pago. Los plazos se confirman al acordar el
          alcance y contar con los accesos e información necesarios.
        </p>

        <div className="s-pricing-conversation">
          <div>
            <h3>¿No sabés por dónde empezar?</h3>
            <p>
              Contanos cómo trabajás y te ayudamos a definir una primera versión
              útil.
            </p>
          </div>
          <a className="s-text-link" href="#contacto">
            Contanos qué necesitás
            <SiteIcon name="arrow" className="s-icon" />
          </a>
        </div>
      </div>
    </section>
  );
}
