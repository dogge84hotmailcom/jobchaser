import Header from "./components/Header";
import { Outlet } from "react-router-dom";
import { useTheme } from "./components/themecontext";
import { useEffect } from "react";
import "./App.css";

export default function AppLayout() {
  const { theme } = useTheme();

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

  return (
    <>
      <div className="app-container">
        <Header />
        <main className="app-main">
          <Outlet />
        </main>
      </div>
    </>
  );
}
