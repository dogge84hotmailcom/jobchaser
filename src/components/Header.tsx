import { Link } from "react-router-dom";
import { useTheme } from "./themecontext";
import {
  Moon,
  Sun,
  Briefcase,
  LogIn,
  UserPlus,
  Bookmark,
  LogOut,
} from "lucide-react";
import { useAuthStore } from "../store/authstore";
import { useFilterStore } from "../store/filterstore";

export default function Header() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  const logout = useAuthStore((state) => state.logout);

  const { theme, toggleTheme } = useTheme();

  // Läser in alla filter från store
  const textFilter = useFilterStore((state) => state.textFilter);
  const employerFilter = useFilterStore((state) => state.employerFilter);
  const locationFilter = useFilterStore((state) => state.locationFilter);
  const deadlineFilter = useFilterStore((state) => state.deadlineFilter);

  const activeFilters = [
    textFilter,
    employerFilter,
    locationFilter,
    deadlineFilter,
  ].filter((filter) => filter && filter.trim() !== "").length;

  return (
    <>
      <header className="header">
        <div className="header-headline">
          <h1>Jobchaser</h1>
          {activeFilters > 0 && (
            <span className="active-filters-icon">{activeFilters}</span>
          )}
        </div>
        <div className="header-control">
          <nav className="header-nav">
            <Link to="/jobs" data-tooltip="Jobs">
              <Briefcase size={32} />
            </Link>

            {isAuthenticated ? (
              <button
                onClick={logout}
                data-tooltip="Sign out"
                className="signout-button"
                aria-label="Sign out"
              >
                <LogOut size={32} />
              </button>
            ) : (
              <>
                <Link to="/signin" data-tooltip="Sign in">
                  <LogIn size={32} />
                </Link>
                <Link to="/signup" data-tooltip="Create account">
                  <UserPlus size={32} />
                </Link>
              </>
            )}

            <Link to="/saved-jobs" data-tooltip="Saved Jobs">
              <Bookmark size={32} />
            </Link>
          </nav>
          <button
            type="button"
            className="theme-toggle"
            aria-label="Toggle dark mode"
            onClick={toggleTheme}
            data-tooltip={theme === "dark" ? "Light mode" : "Dark mode"}
          >
            {theme === "dark" ? <Sun size={32} /> : <Moon size={32} />}
          </button>
        </div>
      </header>
    </>
  );
}
