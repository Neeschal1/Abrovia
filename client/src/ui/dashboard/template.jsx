import { Outlet } from "react-router-dom";
import Sidebar from "./sidebar";
import DashboardHeader from "./header";

const Template = () => {
  return (
    <div className="min-h-screen bg-background">
      <Sidebar />
      <div className="lg:ml-64">
        <DashboardHeader />
        <main className="min-h-[calc(100vh-80px)] px-5 py-6 sm:px-8 lg:px-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Template;