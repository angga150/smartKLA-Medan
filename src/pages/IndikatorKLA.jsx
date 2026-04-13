import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Layout from "../components/Layout/Layout";
import { ChevronDown, ChevronUp } from "lucide-react";
import { indicators } from "../data/mockData";

export default function IndikatorKLA() {
  const { t } = useTranslation();
  const [expandedKlaster, setExpandedKlaster] = useState(1);

  const klasterList = [
    {
      id: 1,
      name: indicators.klaster1.name,
      data: indicators.klaster1,
      target: indicators.klaster1.target,
    },
    {
      id: 2,
      name: indicators.klaster2.name,
      data: indicators.klaster2,
      target: indicators.klaster2.target,
    },
    {
      id: 3,
      name: indicators.klaster3.name,
      data: indicators.klaster3,
      target: indicators.klaster3.target,
    },
    {
      id: 4,
      name: indicators.klaster4.name,
      data: indicators.klaster4,
      target: indicators.klaster4.target,
    },
    {
      id: 5,
      name: indicators.klaster5.name,
      data: indicators.klaster5,
      target: indicators.klaster5.target,
    },
  ];

  const getProgressColor = (value, target) => {
    const percentage = (value / target) * 100;
    if (percentage >= 80) return "bg-green-500";
    if (percentage >= 60) return "bg-yellow-500";
    return "bg-red-500";
  };

  const avgScore = Math.round(
    klasterList.reduce((sum, k) => {
      const avg =
        k.data.items.reduce((s, item) => s + item.value, 0) /
        k.data.items.length;
      return sum + avg;
    }, 0) / 5,
  );

  return (
    <Layout userRole="admin">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white">
          {t("indikatorKLA.title")}
        </h1>
        <p className="text-white/70 mt-1">
          {t("indikatorKLA.subtitle")}
        </p>
      </div>

      {/* Overall Score */}
      <div className="card bg-gradient-to-r from-green-600 to-teal-600 mb-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div>
            <p className="text-sm text-white/80 mb-1">{t("indikatorKLA.skorKLA")}</p>
            <p className="text-3xl font-bold text-white">{avgScore}</p>
            <p className="text-xs text-white/60">{t("indikatorKLA.target2025")}</p>
          </div>
          <div className="flex-1 max-w-md w-full mt-4 md:mt-0">
            <div className="flex justify-between text-sm mb-1 text-white">
              <span>{t("indikatorKLA.progressLabel")}</span>
              <span>{avgScore} / 85</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-3">
              <div
                className="bg-white h-3 rounded-full"
                style={{ width: `${(avgScore / 85) * 100}%` }}
              ></div>
            </div>
          </div>
        </div>
      </div>

      {/* Klaster List */}
      <div className="space-y-4">
        {klasterList.map((klaster) => {
          const items = klaster.data.items;
          const avgScoreKlaster = Math.round(
            items.reduce((sum, item) => sum + item.value, 0) / items.length,
          );
          const isExpanded = expandedKlaster === klaster.id;

          return (
            <div
              key={klaster.id}
              className="card bg-white/10 backdrop-blur-lg border border-white/20 overflow-hidden"
            >
              <button
                onClick={() =>
                  setExpandedKlaster(isExpanded ? null : klaster.id)
                }
                className="w-full flex justify-between items-center"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-sm font-bold
                    ${
                      klaster.id === 1
                        ? "bg-blue-500"
                        : klaster.id === 2
                          ? "bg-green-500"
                          : klaster.id === 3
                            ? "bg-yellow-500"
                            : klaster.id === 4
                              ? "bg-purple-500"
                              : "bg-red-500"
                    }`}
                  >
                    {klaster.id}
                  </div>
                  <div className="text-left">
                    <h3 className="font-semibold text-white">{klaster.name}</h3>
                    <p className="text-xs text-white/50">
                      {t("indikatorKLA.target")} {klaster.target}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p
                      className={`text-lg font-bold ${avgScoreKlaster >= 70 ? "text-green-400" : avgScoreKlaster >= 50 ? "text-yellow-400" : "text-red-400"}`}
                    >
                      {avgScoreKlaster}
                    </p>
                    <p className="text-xs text-white/50">{t("indikatorKLA.rataRata")}</p>
                  </div>
                  {isExpanded ? (
                    <ChevronUp size={20} className="text-white" />
                  ) : (
                    <ChevronDown size={20} className="text-white" />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div className="mt-4 pt-4 border-t border-white/20">
                  <div className="space-y-4">
                    {items.map((item, idx) => {
                      const percentage = (item.value / item.target) * 100;
                      return (
                        <div key={idx}>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-white/80">{item.name}</span>
                            <span className="text-white/60">
                              {item.value} / {item.target}
                            </span>
                          </div>
                          <div className="w-full bg-white/20 rounded-full h-2">
                            <div
                              className={`${getProgressColor(item.value, item.target)} h-2 rounded-full transition-all duration-500`}
                              style={{ width: `${percentage}%` }}
                            ></div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </Layout>
  );
}
