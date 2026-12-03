import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "../components/dashboard/Sidebar";
import Header from "../components/dashboard/Header";

export default function DashboardLayout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleOpenSidebar = () => {
    setIsSidebarOpen(true);
  };

  const handleCloseSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-background">

      {/* Sidebar */}
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={handleCloseSidebar}
      />

      {/* Área principal */}
      <div className="min-h-screen lg:pl-72">

        {/* Header */}
        <Header onMenuClick={handleOpenSidebar} />

        {/* Conteúdo das páginas */}
        <main className="px-5 pb-8 pt-24 sm:px-8">
          <Outlet />
        </main>

      </div>
    </div>
  );
}
