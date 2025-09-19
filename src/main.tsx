import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import "./App.css";
import { SidebarProvider } from "./components/ui/sidebar";
import { AppSidebar } from "./components/global/AppSidebar";
import { ThemeProvider } from "./components/theme-provider";
import RootRouter from "./Routes/RootRouter";


createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <ThemeProvider defaultTheme="dark" storageKey="vite-ui-theme">
      <SidebarProvider>
          <AppSidebar />
        <RootRouter />
      </SidebarProvider>
    </ThemeProvider>
  </StrictMode>
);
