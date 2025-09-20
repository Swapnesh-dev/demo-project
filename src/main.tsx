import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./App.css";
import { SidebarProvider } from "./components/ui/sidebar";
import { AppSidebar } from "./components/global/AppSidebar";
import { ThemeProvider } from "./components/theme-provider";
import RootRouter from "./Routes/RootRouter";
import { useIsMobile } from "./hooks/use-mobile";
import { createPortal } from "react-dom";

const Main = () => {
  const isMobile = useIsMobile();

  if (isMobile) {
    return createPortal(
      <div
        role="dialog"
        aria-modal="true"
        className="fixed inset-0 z-50 flex items-center justify-center p-6"
        style={{
          background: "color-mix(in srgb, var(--background) 88%, transparent)",
        }}
      >
        <h2 className="text-lg font-base leading-tight text-center">
          We don't support mobile yet
        </h2>
      </div>,
      document.body
    );
  }
  return (
    <StrictMode>
      <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
        <SidebarProvider>
          <AppSidebar />
          <RootRouter />
        </SidebarProvider>
      </ThemeProvider>
    </StrictMode>
  );
};

export default Main;

createRoot(document.getElementById("root")!).render(<Main />);
