import { Link, useLocation } from "react-router-dom";
import DarkModeToggle from "./DarkModeToggle";
import { FaTachometerAlt, FaProcedures, FaChartBar } from "react-icons/fa";

export default function Layout({ children }) {
  const location = useLocation();

  const menuItems = [
    { name: "Dashboard", path: "/", icon: <FaTachometerAlt /> },
    { name: "Surgical Procedures", path: "/procedures", icon: <FaProcedures /> },
    { name: "Reports", path: "/reports", icon: <FaChartBar /> },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors">
      {/* Sidebar */}
      <aside className="w-72 bg-gray-900 dark:bg-gray-800 text-white flex flex-col p-6 gap-6 shadow-lg">
        <h1 className="text-3xl font-bold mb-6">Surgical App</h1>
        <nav className="flex flex-col gap-4">
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.name}
                to={item.path}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-all hover:bg-gray-700 dark:hover:bg-gray-600 ${
                  isActive ? "bg-blue-600 dark:bg-blue-500 font-semibold shadow-md" : ""
                }`}
              >
                <span className="text-lg">{item.icon}</span>
                <span className="text-md">{item.name}</span>
              </Link>
            );
          })}
        </nav>
        <div className="mt-auto">
          <DarkModeToggle />
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8 overflow-auto">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 dark:text-gray-100">
            {menuItems.find((item) => item.path === location.pathname)?.name || ""}
          </h2>
        </div>
        {children}
      </main>
    </div>
  );
}
