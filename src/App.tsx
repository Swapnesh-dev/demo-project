import { LayoutGrid, TableProperties } from "lucide-react";
import { ThemeModeToggle } from "./components/mode-toggle";
import { Button } from "./components/ui/button";
import { useState } from "react";
type Props = {
  children: React.ReactNode;
};

const App: React.FC<Props> = ({ children }) => {
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  return (
    <div className="w-full h-screen">
      <div className="w-full  flex justify-end items-center p-5">
        <div className="flex items-center gap-2">
          {/* View Mode Toggle */}
          <div className="flex rounded-lg border border-border bg-background p-1">
            <Button
              variant={viewMode === "grid" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("grid")}
              className="h-7 px-2"
            >
              <LayoutGrid className="h-3 w-3" />
            </Button>
            <Button
              variant={viewMode === "table" ? "default" : "ghost"}
              size="sm"
              onClick={() => setViewMode("table")}
              className="h-7 px-2"
            >
              <TableProperties className="h-3 w-3" />
            </Button>
          </div>
          <ThemeModeToggle />
        </div>
      </div>
      <div className="h-full overflow-auto pr-6">{children}</div>
    </div>
  );
};

export default App;
