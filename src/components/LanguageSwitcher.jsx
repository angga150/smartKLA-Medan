import React from "react";
import { useTranslation } from "react-i18next";
import { Globe } from "lucide-react";

const LanguageSwitcher = () => {
  const { i18n, t } = useTranslation();

  const languages = [
    { code: "id", name: "Indonesia", flag: "🇮🇩" },
    { code: "en", name: "English", flag: "🇬🇧" },
    { code: "ms", name: "Malaysia", flag: "🇲🇾" },
  ];

  const currentLanguage =
    languages.find((lang) => lang.code === i18n.language) || languages[0];

  return (
    <div className="relative group">
      <button className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition text-white">
        <Globe size={16} />
        <span>
          {currentLanguage.flag} {currentLanguage.name}
        </span>
      </button>
      <div className="absolute right-0 mt-2 w-40 bg-gray-800 rounded-lg shadow-xl border border-white/10 hidden group-hover:block z-50">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => i18n.changeLanguage(lang.code)}
            className={`w-full text-left px-4 py-2 text-sm transition first:rounded-t-lg last:rounded-b-lg
              ${
                i18n.language === lang.code
                  ? "bg-green-600 text-white"
                  : "text-white/70 hover:bg-white/10 hover:text-white"
              }`}
          >
            {lang.flag} {lang.name}
          </button>
        ))}
      </div>
    </div>
  );
};

export default LanguageSwitcher;
