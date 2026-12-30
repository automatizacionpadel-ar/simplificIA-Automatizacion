import React, { lazy, Suspense, useState, useEffect, useCallback } from "react";
import { Navbar } from "./components/Navbar";
import { SystemLanding } from "./components/SystemLanding";
import { Footer } from "./components/Footer";
import { WhatsAppFloat } from "./components/WhatsAppFloat";
import type { BillingCycleId } from "./components/fidelizacionPlans";
import { applyPageMetadata, pageFromPath } from "./seo";
import { scrollToCurrentHash } from "./navigation";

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
  "landing" | "fidelizacion" | "solicitud" | "step1" | "step2" | "notfound";

const FIDELIZACION_PATH = "/fidelizacion";
const SOLICITUD_PATH = "/solicitud-tarjeta";

const App: React.FC<{ initialPath: string }> = ({ initialPath }) => {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [view, setView] = useState<AppView>(() => pageFromPath(initialPath));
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
      setView(pageFromPath(window.location.pathname));
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, []);

  // SEO por página.
  useEffect(() => {
    const page =
      view === "fidelizacion"
        ? "fidelizacion"
        : view === "solicitud"
          ? "solicitud"
          : view === "notfound"
            ? "notfound"
            : "landing";
    applyPageMetadata(page);
  }, [view]);

  // Reposition after rendering and closing the mobile menu. Never reset a
  // same-page hash navigation to the top from the popstate handler.
  useEffect(() => {
    scrollToCurrentHash();
    window.addEventListener("hashchange", scrollToCurrentHash);
    return () => window.removeEventListener("hashchange", scrollToCurrentHash);
  }, [view]);

  const navigate = useCallback((path: string, nextView: AppView) => {
    if (`${window.location.pathname}${window.location.hash}` !== path) {
      window.history.pushState({}, "", path);
    }
    setView(nextView);
    if (!path.includes("#")) window.scrollTo({ top: 0 });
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
      navigate(`/#${encodeURIComponent(id)}`, "landing");
      scrollToCurrentHash();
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

  if (view === "notfound") {
    return (
      <div className="system-site">
        <main className="max-w-3xl mx-auto px-6 py-24 min-h-screen">
          <a href="/" aria-label="Simplificia, inicio">
            <img
              src="/img/logo.png"
              width="185"
              height="32"
              alt="Simplificia"
            />
          </a>
          <p className="mt-16 text-sm">404 · Página no encontrada</p>
          <h1 className="text-4xl mt-5 mb-6">Volvamos a simplificar.</h1>
          <p>
            La página que buscás no existe. Conocé nuestros sistemas a medida
            para empresas en Argentina.
          </p>
          <a href="/" className="inline-block mt-8 underline">
            Volver al inicio
          </a>
        </main>
      </div>
    );
  }
  return <SystemLanding />;
};

export default function AppWithLoading({
  initialPath = typeof window === "undefined" ? "/" : window.location.pathname,
}: {
  initialPath?: string;
}) {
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
      <App initialPath={initialPath} />
    </Suspense>
  );
}
