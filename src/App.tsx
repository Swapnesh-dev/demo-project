import React from "react";
import { ThemeModeToggle } from "./components/mode-toggle";
import { Card } from "./components/ui/card";
import { ScrollArea } from "./components/ui/scroll-area";
import { SidebarTrigger } from "./components/ui/sidebar";

type Props = {
  children: React.ReactNode;
};

const App: React.FC<Props> = ({ children }) => {
  return (
    <div className="w-full h-screen p-5 gap-5 flex flex-col overflow-hidden">
      <Card className="px-2 !py-2 flex-none w-full">
        <div className="w-full flex justify-between items-center">
          <SidebarTrigger />
          <ThemeModeToggle />
        </div>
      </Card>
      <div className="flex-1 overflow-hidden w-full rounded-md min-h-0">
        <ScrollArea className="h-full w-full overflow-auto">
          {children}
        </ScrollArea>
      </div>
    </div>
  );
};

export default App;
