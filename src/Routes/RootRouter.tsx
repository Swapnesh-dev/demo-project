import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Dashboard from "@/pages/Dashboard";
import App from "@/App";
import RoutesConfig from "./Routes.Config";



const RootRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <App>
        <Routes>
          <Route path={RoutesConfig.dashboard} element={<Dashboard />} />
          {/* <Route path={RoutesConfig.AddBook} element={<AddBook />} /> */}
          <Route path="*" element={<Dashboard />} />
        </Routes>
      </App>
    </BrowserRouter>
  );
};

export default RootRouter;
