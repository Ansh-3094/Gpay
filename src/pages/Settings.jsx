import { Bell, ChevronRight, Moon, Shield, Sun } from "lucide-react";
import PageHeader from "../components/PageHeader";
import { useApp } from "../hooks/useApp";

export default function Settings() {
  const { theme, toggleTheme, showToast } = useApp();

  return (
    <div className="page-screen">
      <PageHeader title="Settings" backTo="/profile" />
      <div className="page-body">
        <div className="screen-intro">
          <span className="screen-kicker">PREFERENCES</span>
          <h2>Make it yours</h2>
          <p>Settings are stored locally in this browser.</p>
        </div>
        <section className="settings-group">
          <h3>Appearance</h3>
          <button className="settings-row" onClick={toggleTheme} type="button">
            <span className="settings-icon">
              {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
            </span>
            <span>
              <strong>Theme</strong>
              <small>{theme === "light" ? "Light mode" : "Dark mode"}</small>
            </span>
            <span className="theme-switch" aria-label="Toggle theme">
              <i className={theme === "dark" ? "checked" : ""} />
            </span>
          </button>
        </section>
        <section className="settings-group">
          <h3>Notifications</h3>
          <button
            className="settings-row"
            onClick={() =>
              showToast("Notification preferences are local  settings.")
            }
            type="button"
          >
            <span className="settings-icon">
              <Bell size={19} />
            </span>
            <span>
              <strong>Payment updates</strong>
              <small> notifications only</small>
            </span>
            <ChevronRight size={17} />
          </button>
          <button
            className="settings-row"
            onClick={() =>
              showToast("Promotional notifications are local  settings.")
            }
            type="button"
          >
            <span className="settings-icon">
              <Bell size={19} />
            </span>
            <span>
              <strong>Offers and rewards</strong>
              <small>Sample promotions</small>
            </span>
            <ChevronRight size={17} />
          </button>
        </section>
        <section className="settings-group">
          <h3>Privacy</h3>
          <button
            className="settings-row"
            onClick={() => showToast("No data leaves this browser in the .")}
            type="button"
          >
            <span className="settings-icon">
              <Shield size={19} />
            </span>
            <span>
              <strong>Privacy and security</strong>
              <small>No server or banking connection</small>
            </span>
            <ChevronRight size={17} />
          </button>
        </section>
        <div className="-inline-note">
          <span className="-dot" /> All settings and data are local to this
          browser
        </div>
      </div>
    </div>
  );
}
