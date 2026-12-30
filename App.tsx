import React, { lazy, Suspense, useState, useEffect, useCallback } from "react";
import { Navbar } from "./components/Navbar";
import { SystemLanding } from "./components/SystemLanding";
import { Footer } from "./components/Footer";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import type { BillingCycleId } from "./components/fidelizacionPlans";

const Fidelizacion = lazy(() =>
  import("./components/Fidelizacion").then((module) => ({
    default: module.Fidelizacion,
  })),
);
const AuditStep1 = lazy(() =>
  import("./components/AuditStep1").then((module) => ({
    default: module.AuditStep1,
  })),
);
const AuditStep2 = lazy(() =>
  import("./components/AuditStep2").then((module) => ({
    default: module.AuditStep2,
  })),
);
const SolicitudTarjeta = lazy(() =>
  import("./components/SolicitudTarjeta").then((module) => ({
    default: module.SolicitudTarjeta,
  })),
);

export type AppView =
  "landing" | "fidelizacion" | "solicitud" | "step1" | "step2";

const FIDELIZACION_PATH = "/fidelizacion";
const SOLICITUD_PATH = "/solicitud-tarjeta";

const PAGE_META: Record<
  "landing" | "fidelizacion" | "solicitud",
  { title: string; description: string }
> = {
  landing: {
    title: "Simplificia | Sistemas a medida para tu empresa",
    description:
      "Creamos sistemas a medida para empresas de Argentina. Organizá presupuestos, trabajos, clientes y cobros. Conocé nuestro sistema de logística.",
  },
  fidelizacion: {
    title: "Tarjetas de fidelización digitales para comercios | SimplificIA",
    description:
      "Tarjeta de fidelización digital para comercios en Argentina: tarjeta de sellos digital y por puntos en la billetera del celular. Sin apps ni cartón.",
  },
  solicitud: {
    title: "Solicitá tu tarjeta digital | SimplificIA",
    description:
      "Completá el formulario y solicitá tu tarjeta de fidelización digital para tu comercio. Te mostramos cómo quedaría, sin compromiso.",
  },
};

function viewFromPath(): "landing" | "fidelizacion" | "solicitud" {
  const path = window.location.pathname.replace(/\/+$/, "") || "/";
  if (path === SOLICITUD_PATH) return "solicitud";
  return path === FIDELIZACION_PATH ? "fidelizacion" : "landing";
}

function setMetaDescription(content: string) {
  let tag = document.querySelector('meta[name="description"]');
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute("name", "description");
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

const App: React.FC = () => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [view, setView] = useState<AppView>(() => viewFromPath());
  const [planSolicitud, setPlanSolicitud] = useState<string | null>(null);
  const [billingCycleSolicitud, setBillingCycleSolicitud] =
    useState<BillingCycleId>("monthly");

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  // Sincroniza la vista con la URL (botones atrás/adelante del navegador).
  useEffect(() => {
    const onPopState = () => {
      setView(viewFromPath());
      window.scrollTo({ top: 0 });
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // SEO por página.
  useEffect(() => {
    const meta =
      view === "fidelizacion"
        ? PAGE_META.fidelizacion
        : view === "solicitud"
          ? PAGE_META.solicitud
          : PAGE_META.landing;
    document.title = meta.title;
    setMetaDescription(meta.description);
  }, [view]);

  // Scroll a ancla en carga directa (ej.: /#servicios o /fidelizacion#planes).
  useEffect(() => {
    if (window.location.hash) {
      const id = window.location.hash.slice(1);
      const t = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView();
      }, 60);
      return () => window.clearTimeout(t);
    }
  }, []);

  const navigate = useCallback((path: string, nextView: AppView) => {
    if (window.location.pathname !== path) {
      window.history.pushState({}, "", path);
    }
    setView(nextView);
    window.scrollTo({ top: 0 });
  }, []);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);
  const startAudit = () => setView("step1");
  const goToStep2 = () => setView("step2");
  const goHome = useCallback(() => navigate("/", "landing"), [navigate]);
  const goFidelizacion = useCallback(
    () => navigate(FIDELIZACION_PATH, "fidelizacion"),
    [navigate],
  );
  const goSolicitud = useCallback(
    (plan?: string | null, billingCycle?: BillingCycleId) => {
      if (plan !== undefined) setPlanSolicitud(plan);
      if (billingCycle !== undefined) setBillingCycleSolicitud(billingCycle);
      navigate(SOLICITUD_PATH, "solicitud");
    },
    [navigate],
  );

  // Los links de secciones vuelven al home (si hace falta) y scrollean a la sección.
  const goSection = useCallback(
    (id: string) => {
      if (window.location.pathname !== "/") {
        navigate("/", "landing");
      }
      window.requestAnimationFrame(() => {
        window.setTimeout(() => {
          document
            .getElementById(id)
            ?.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 100);
      });
    },
    [navigate],
  );

  if (view === "step1") {
    return <AuditStep1 onNext={goToStep2} onHome={goHome} />;
  }
  if (view === "step2") {
    return <AuditStep2 onBack={() => setView("step1")} onHome={goHome} />;
  }

  if (view === "solicitud") {
    return (
      <div className="min-h-screen flex flex-col bg-[#F9FAFB] dark:bg-[#111827] transition-colors duration-300">
        <Navbar
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
          isFidelizacion
          onGoHome={goHome}
          onGoSection={goSection}
        />
        <main className="flex-1">
          <SolicitudTarjeta
            key={`${planSolicitud ?? "sin-plan"}-${billingCycleSolicitud}`}
            planInicial={planSolicitud}
            billingCycleInicial={billingCycleSolicitud}
            onBack={goFidelizacion}
            onHome={goHome}
          />
        </main>
        <Footer onGoFidelizacion={goFidelizacion} onGoSection={goSection} />
        <WhatsAppFloat />
      </div>
    );
  }

  const shellClass =
    "min-h-screen flex flex-col bg-[#F9FAFB] dark:bg-[#111827] transition-colors duration-300 selection:bg-primary/20 selection:text-primary-dark";

  if (view === "fidelizacion") {
    return (
      <div className={shellClass}>
        <Navbar
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
          isFidelizacion
          onGoHome={goHome}
          onGoSection={goSection}
        />
        <main className="flex-1">
          <Fidelizacion onStartAudit={startAudit} onSolicitar={goSolicitud} />
        </main>
        <Footer onGoFidelizacion={goFidelizacion} onGoSection={goSection} />
        <WhatsAppFloat />
      </div>
    );
  }

  return <SystemLanding />;
};

export default function AppWithLoading() {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          className="min-h-screen flex items-center justify-center bg-[#10231d] text-[#f5f3eb]"
        >
          Cargando…
        </div>
      }
    >
      <App />
    </Suspense>
  );
}
