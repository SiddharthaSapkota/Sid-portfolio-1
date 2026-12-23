import { useState } from "react";

const STORAGE_KEY = "portfolio-analytics-consent";

function getPreference() {
  try {
    return localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function PrivacySettings({ open, onClose }) {
  const [preference, setPreference] = useState(getPreference);
  const [error, setError] = useState("");

  const savePreference = (value) => {
    try {
      localStorage.setItem(STORAGE_KEY, value);
    } catch {
      setError("Unable to save your privacy preference.");
      return;
    }

    if (value === "declined") {
      window["ga-disable-G-HD9Z5NGWKC"] = true;

      // Remove cookies used by this Analytics property
      const cookies = ["_ga", "_ga_HD9Z5NGWKC"];

      cookies.forEach((cookie) => {
        document.cookie = `${cookie}=; Max-Age=0; path=/`;

        document.cookie =
          `${cookie}=; Max-Age=0; path=/; ` +
          "domain=siddharthasapkota.com.np";
      });
    }

    const changed = preference !== value;

    setPreference(value);
    onClose();

    const isProduction = [
      "www.siddharthasapkota.com.np",
      "siddharthasapkota.com.np",
    ].includes(window.location.hostname);

    if (changed && isProduction) {
      window.location.reload();
    }
  };

  if (preference && !open) {
    return null;
  }

  return (
    <aside
      aria-label="Analytics privacy settings"
      className="fixed bottom-4 left-4 right-4 sm:right-auto sm:max-w-sm z-[60] bg-[#111827] border border-slate-700 rounded-xl p-5 shadow-2xl"
    >
      <h2 className="text-lg font-semibold text-slate-100">
        Privacy Settings
      </h2>

      <p className="text-sm text-slate-400 leading-relaxed mt-2">
        I use optional Google Analytics cookies to understand
        how visitors find and interact with my portfolio,
        including page visits, approximate location and CV
        downloads. You can accept or decline analytics.
      </p>

      <a
        href="https://policies.google.com/technologies/partner-sites"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block text-xs text-teal-400 hover:underline mt-3"
      >
        Learn how Google handles this data
      </a>

      {error && (
        <p role="alert" className="text-red-400 text-xs mt-3">
          {error}
        </p>
      )}

      <div className="grid grid-cols-2 gap-3 mt-5">
        <button
          type="button"
          onClick={() => savePreference("declined")}
          className="border border-slate-600 rounded-lg px-4 py-2.5 text-sm text-slate-200 hover:border-teal-400 transition-colors cursor-pointer"
        >
          Decline
        </button>

        <button
          type="button"
          onClick={() => savePreference("accepted")}
          className="bg-teal-400 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-950 hover:bg-teal-300 transition-colors cursor-pointer"
        >
          Accept
        </button>
      </div>

      {preference && (
        <button
          type="button"
          onClick={onClose}
          className="block mx-auto mt-3 text-xs text-slate-400 hover:text-slate-100 cursor-pointer"
        >
          Close
        </button>
      )}
    </aside>
  );
}

export default PrivacySettings;