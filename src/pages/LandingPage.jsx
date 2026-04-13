import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import {
  ShieldCheck,
  Globe,
  Users,
  School,
  Heart,
  BarChart3,
  Bell,
  MapPin,
  TrendingUp,
  Shield,
  CheckCircle,
  ArrowRight,
  Play,
  X,
  Menu,
  FileText,
  Zap,
  Building2,
  Clock,
  Target,
  Award,
} from "lucide-react";

export default function LandingPage() {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* ============ NAVBAR ============ */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-lg py-2" : "bg-white/95 backdrop-blur-sm py-4"}`}
      >
        <div className="container mx-auto px-4 md:px-6 flex justify-between items-center">
          <div
            className="flex items-center gap-2 cursor-pointer"
            onClick={() => scrollToSection("home")}
          >
            <div className="bg-gradient-to-r from-green-600 to-teal-600 p-2 rounded-xl">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <span className="font-bold text-xl bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
              Smart<span className="text-gray-800">KLA</span>
            </span>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
              Medan
            </span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            <button
              onClick={() => scrollToSection("home")}
              className="text-gray-600 hover:text-green-600 transition"
            >
              {t("landing.navHome")}
            </button>
            <button
              onClick={() => scrollToSection("problems")}
              className="text-gray-600 hover:text-green-600 transition"
            >
              {t("landing.navProblems")}
            </button>
            <button
              onClick={() => scrollToSection("features")}
              className="text-gray-600 hover:text-green-600 transition"
            >
              {t("landing.navFeatures")}
            </button>
            <button
              onClick={() => scrollToSection("how-it-works")}
              className="text-gray-600 hover:text-green-600 transition"
            >
              {t("landing.navHowItWorks")}
            </button>
            <button
              onClick={() => scrollToSection("impact")}
              className="text-gray-600 hover:text-green-600 transition"
            >
              {t("landing.navImpact")}
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group">
              <button className="flex items-center gap-1 px-3 py-2 rounded-lg border border-gray-200 hover:border-green-300 transition bg-white">
                <Globe size={16} />
                <span className="text-sm">
                  {i18n.language === "id"
                    ? "🇮🇩 ID"
                    : i18n.language === "en"
                      ? "🇬🇧 EN"
                      : "🇲🇾 MS"}
                </span>
              </button>
              <div className="absolute right-0 mt-2 w-36 bg-white rounded-lg shadow-lg hidden group-hover:block z-50 border">
                <button
                  onClick={() => i18n.changeLanguage("id")}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-t-lg"
                >
                  🇮🇩 Indonesia
                </button>
                <button
                  onClick={() => i18n.changeLanguage("en")}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100"
                >
                  🇬🇧 English
                </button>
                <button
                  onClick={() => i18n.changeLanguage("ms")}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded-b-lg"
                >
                  🇲🇾 Malaysia
                </button>
              </div>
            </div>

            <button
              onClick={() => navigate("/login")}
              className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-5 py-2 rounded-lg font-semibold hover:shadow-lg transition transform hover:scale-105"
            >
              Login
            </button>

            <button
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t mt-2 py-4 px-4 shadow-lg">
            <div className="flex flex-col gap-3">
              <button
                onClick={() => scrollToSection("home")}
                className="text-gray-600 hover:text-green-600 py-2 text-left"
              >
                {t("landing.navHome")}
              </button>
              <button
                onClick={() => scrollToSection("problems")}
                className="text-gray-600 hover:text-green-600 py-2 text-left"
              >
                {t("landing.navProblems")}
              </button>
              <button
                onClick={() => scrollToSection("features")}
                className="text-gray-600 hover:text-green-600 py-2 text-left"
              >
                {t("landing.navFeatures")}
              </button>
              <button
                onClick={() => scrollToSection("how-it-works")}
                className="text-gray-600 hover:text-green-600 py-2 text-left"
              >
                {t("landing.navHowItWorks")}
              </button>
              <button
                onClick={() => scrollToSection("impact")}
                className="text-gray-600 hover:text-green-600 py-2 text-left"
              >
                {t("landing.navImpact")}
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* ============ HERO SECTION - MEDAN ============ */}
      <section
        id="home"
        className="min-h-screen flex items-center pt-20 relative overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-teal-50"></div>
        <div className="absolute top-20 right-0 w-96 h-96 bg-green-200 rounded-full filter blur-3xl opacity-30"></div>
        <div className="absolute bottom-20 left-0 w-96 h-96 bg-teal-200 rounded-full filter blur-3xl opacity-30"></div>

        <div className="container mx-auto px-4 md:px-6 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center gap-2 bg-green-100 px-4 py-2 rounded-full mb-6">
                <span className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></span>
                <span className="text-sm text-green-600 font-medium">
                  Kota Medan - Sumatera Utara
                </span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold text-gray-800 leading-tight mb-4">
                Wujudkan
                <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                  {" "}
                  Medan Kota Layak Anak
                </span>
                dengan Teknologi AI
              </h1>
              <p className="text-gray-500 text-lg mb-8 leading-relaxed">
                {t("landing.heroDesc")}
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => navigate("/login")}
                  className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-xl transition transform hover:scale-105 flex items-center gap-2"
                >
                  Mulai Sekarang <ArrowRight size={18} />
                </button>
                <button
                  onClick={() => scrollToSection("how-it-works")}
                  className="border-2 border-green-600 text-green-600 px-8 py-3 rounded-xl font-semibold hover:bg-green-50 transition flex items-center gap-2"
                >
                  <Play size={18} /> Pelajari Lebih
                </button>
              </div>

              <div className="flex gap-8 mt-12 pt-8 border-t border-gray-200">
                <div>
                  <p className="text-2xl font-bold text-gray-800">21</p>
                  <p className="text-sm text-gray-500">Kecamatan Terpantau</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">500+</p>
                  <p className="text-sm text-gray-500">Sekolah</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-gray-800">85%</p>
                  <p className="text-sm text-gray-500">Target 2025</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-green-600 to-teal-600 rounded-3xl p-8 shadow-2xl">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Building2 className="w-10 h-10 text-white" />
                    <div>
                      <p className="text-white font-semibold">
                        Smart KLA Medan
                      </p>
                      <p className="text-white/70 text-sm">Active Monitoring</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-white/80 text-sm">
                        Skor KLA Medan
                      </span>
                      <span className="text-white font-bold">68.5</span>
                    </div>
                    <div className="w-full bg-white/20 rounded-full h-2">
                      <div
                        className="bg-white h-2 rounded-full"
                        style={{ width: "68%" }}
                      ></div>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mt-4">
                      <div className="bg-white/10 rounded-lg p-3 text-center">
                        <p className="text-white/60 text-xs">Kasus Aktif</p>
                        <p className="text-white font-bold text-xl">127</p>
                      </div>
                      <div className="bg-white/10 rounded-lg p-3 text-center">
                        <p className="text-white/60 text-xs">Kecamatan Rawan</p>
                        <p className="text-white font-bold text-xl">5</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-5 -right-5 bg-white rounded-2xl shadow-xl p-3 animate-bounce">
                <Bell className="w-6 h-6 text-green-600" />
              </div>
              <div className="absolute -bottom-5 -left-5 bg-white rounded-2xl shadow-xl p-3 animate-pulse">
                <TrendingUp className="w-6 h-6 text-teal-600" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ MASALAH KHUSUS MEDAN ============ */}
      <section id="problems" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {t("landing.problemsTitle1")}
              <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                {" "}
                {t("landing.problemsTitle2")}
              </span>
            </h2>
            <p className="text-gray-500">
              {t("landing.problemsSubtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-red-50 rounded-2xl p-6 border-l-4 border-red-500">
              <div className="text-4xl mb-3">📊</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {t("landing.problem1Title")}
              </h3>
              <p className="text-gray-600">
                {t("landing.problem1Desc")}
              </p>
              <p className="text-sm text-red-500 mt-3 font-semibold">
                {t("landing.problem1Trend")}
              </p>
            </div>
            <div className="bg-yellow-50 rounded-2xl p-6 border-l-4 border-yellow-500">
              <div className="text-4xl mb-3">🏫</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {t("landing.problem2Title")}
              </h3>
              <p className="text-gray-600">
                {t("landing.problem2Desc")}
              </p>
              <p className="text-sm text-yellow-500 mt-3 font-semibold">
                {t("landing.problem2Trend")}
              </p>
            </div>
            <div className="bg-blue-50 rounded-2xl p-6 border-l-4 border-blue-500">
              <div className="text-4xl mb-3">👶</div>
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                {t("landing.problem3Title")}
              </h3>
              <p className="text-gray-600">
                {t("landing.problem3Desc")}
              </p>
              <p className="text-sm text-blue-500 mt-3 font-semibold">
                {t("landing.problem3Trend")}
              </p>
            </div>
          </div>

          <div className="mt-8 bg-gray-50 rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <MapPin className="w-5 h-5 text-green-600" />
              <h3 className="font-semibold text-gray-800">
                {t("landing.rawan")}
              </h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {[
                "Medan Belawan",
                "Medan Labuhan",
                "Medan Marelan",
                "Medan Tuntungan",
                "Medan Johor",
              ].map((area, idx) => (
                <span
                  key={idx}
                  className="px-3 py-1 bg-red-100 text-red-600 rounded-full text-sm"
                >
                  ⚠️ {area}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ============ FEATURES SECTION ============ */}
      <section
        id="features"
        className="py-20 bg-gradient-to-br from-green-50 to-teal-50"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {t("landing.featuresTitle1")}
              <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                {" "}
                {t("landing.featuresTitle2")}
              </span>
            </h2>
            <p className="text-gray-500">
              {t("landing.featuresSubtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <BarChart3 className="w-8 h-8" />,
                title: t("landing.feature1Title"),
                desc: t("landing.feature1Desc"),
                color: "green",
              },
              {
                icon: <Bell className="w-8 h-8" />,
                title: t("landing.feature2Title"),
                desc: t("landing.feature2Desc"),
                color: "teal",
              },
              {
                icon: <MapPin className="w-8 h-8" />,
                title: t("landing.feature3Title"),
                desc: t("landing.feature3Desc"),
                color: "blue",
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: t("landing.feature4Title"),
                desc: t("landing.feature4Desc"),
                color: "green",
              },
              {
                icon: <School className="w-8 h-8" />,
                title: t("landing.feature5Title"),
                desc: t("landing.feature5Desc"),
                color: "orange",
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: t("landing.feature6Title"),
                desc: t("landing.feature6Desc"),
                color: "purple",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition border border-gray-100 group"
              >
                <div
                  className={`w-14 h-14 bg-${feature.color}-100 rounded-xl flex items-center justify-center text-${feature.color}-600 mb-4 group-hover:scale-110 transition`}
                >
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-500">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ HOW IT WORKS ============ */}
      <section id="how-it-works" className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {t("landing.howTitle1")}
              <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                {" "}
                {t("landing.howTitle2")}
              </span>{" "}
              {t("landing.howTitle3")}
            </h2>
            <p className="text-gray-500">
              {t("landing.howSubtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              {
                step: "01",
                title: t("landing.step1Title"),
                desc: t("landing.step1Desc"),
                icon: "📝",
                color: "green",
              },
              {
                step: "02",
                title: t("landing.step2Title"),
                desc: t("landing.step2Desc"),
                icon: "🤖",
                color: "teal",
              },
              {
                step: "03",
                title: t("landing.step3Title"),
                desc: t("landing.step3Desc"),
                icon: "🔔",
                color: "orange",
              },
              {
                step: "04",
                title: t("landing.step4Title"),
                desc: t("landing.step4Desc"),
                icon: "✅",
                color: "green",
              },
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div
                  className={`w-20 h-20 bg-gradient-to-r from-${item.color}-600 to-${item.color}-500 rounded-2xl flex items-center justify-center text-white text-3xl mx-auto mb-4 shadow-lg`}
                >
                  {item.icon}
                </div>
                <div className="text-sm text-green-600 font-bold mb-2">
                  {item.step}
                </div>
                <h3 className="font-semibold text-gray-800 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* Alur Data Medan */}
          <div className="mt-12 bg-gray-50 rounded-2xl p-6">
            <h3 className="font-semibold text-gray-800 mb-4 text-center">
              {t("landing.flowTitle")}
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-4">
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm text-sm">
                {t("landing.flowStep1")}
              </div>
              <ArrowRight size={16} className="text-gray-400" />
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm text-sm">
                {t("landing.flowStep2")}
              </div>
              <ArrowRight size={16} className="text-gray-400" />
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm text-sm">
                {t("landing.flowStep3")}
              </div>
              <ArrowRight size={16} className="text-gray-400" />
              <div className="bg-white px-4 py-2 rounded-lg shadow-sm text-sm">
                {t("landing.flowStep4")}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ IMPACT SECTION - MEDAN ============ */}
      <section
        id="impact"
        className="py-20 bg-gradient-to-br from-green-600 to-teal-600"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center text-white mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              {t("landing.impactTitle")}
            </h2>
            <p className="text-white/80">
              {t("landing.impactSubtitle")}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center">
              <div className="text-4xl mb-3">🎯</div>
              <p className="text-3xl font-bold">{t("landing.impact1Num")}</p>
              <p className="text-white/80 mt-2">
                {t("landing.impact1Desc")}
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center">
              <div className="text-4xl mb-3">🏆</div>
              <p className="text-3xl font-bold">{t("landing.impact2Num")}</p>
              <p className="text-white/80 mt-2">
                {t("landing.impact2Desc")}
              </p>
            </div>
            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6 text-center">
              <div className="text-4xl mb-3">⚡</div>
              <p className="text-3xl font-bold">{t("landing.impact3Num")}</p>
              <p className="text-white/80 mt-2">
                {t("landing.impact3Desc")}
              </p>
            </div>
          </div>

          <div className="mt-8 bg-white/10 backdrop-blur-lg rounded-2xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Award className="w-5 h-5 text-white" />
              <h3 className="font-semibold text-white">
                {t("landing.commitmentTitle")}
              </h3>
            </div>
            <p className="text-white/80 text-sm leading-relaxed">
              {t("landing.commitmentQuote")}
              <br />— <strong>{t("landing.commitmentBy").replace("— ", "")}</strong>
            </p>
          </div>
        </div>
      </section>

      {/* ============ STATISTICS SECTION ============ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {t("landing.statsTitle1")}
              <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                {" "}
                {t("landing.statsTitle2")}
              </span>
            </h2>
            <p className="text-gray-500">
              {t("landing.statsSubtitle")}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              {
                number: "21",
                label: t("landing.stat1Label"),
                icon: <Globe className="w-8 h-8 mx-auto mb-2 text-green-600" />,
              },
              {
                number: "500+",
                label: t("landing.stat2Label"),
                icon: (
                  <School className="w-8 h-8 mx-auto mb-2 text-green-600" />
                ),
              },
              {
                number: "127",
                label: t("landing.stat3Label"),
                icon: (
                  <FileText className="w-8 h-8 mx-auto mb-2 text-green-600" />
                ),
              },
              {
                number: "85%",
                label: t("landing.stat4Label"),
                icon: <Zap className="w-8 h-8 mx-auto mb-2 text-green-600" />,
              },
            ].map((stat, idx) => (
              <div key={idx} className="text-center">
                {stat.icon}
                <p className="text-3xl md:text-4xl font-bold text-gray-800">
                  {stat.number}
                </p>
                <p className="text-gray-500">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section
        id="testimonials"
        className="py-20 bg-gradient-to-br from-green-50 to-teal-50"
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {t("landing.testiTitle1")}
              <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                {" "}
                {t("landing.testiTitle2")}
              </span>
            </h2>
            <p className="text-gray-500">
              {t("landing.testiSubtitle")}
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: t("landing.testi1Name"),
                role: t("landing.testi1Role"),
                content: t("landing.testi1Content"),
                avatar: "👩‍💼",
                rating: 5,
              },
              {
                name: t("landing.testi2Name"),
                role: t("landing.testi2Role"),
                content: t("landing.testi2Content"),
                avatar: "👨‍🏫",
                rating: 5,
              },
              {
                name: t("landing.testi3Name"),
                role: t("landing.testi3Role"),
                content: t("landing.testi3Content"),
                avatar: "👧",
                rating: 5,
              },
            ].map((testimonial, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-md transition"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-teal-600 rounded-full flex items-center justify-center text-white text-xl">
                    {testimonial.avatar}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-800">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-gray-600 italic">"{testimonial.content}"</p>
                <div className="flex text-yellow-400 mt-3">
                  {"★".repeat(testimonial.rating)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ============ CTA SECTION ============ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              {t("landing.ctaTitle1")}
              <span className="bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
                {" "}
                {t("landing.ctaTitle2")}
              </span>
            </h2>
            <p className="text-gray-500 mb-8">
              {t("landing.ctaDesc")}
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <button
                onClick={() => navigate("/login")}
                className="bg-gradient-to-r from-green-600 to-teal-600 text-white px-10 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transition transform hover:scale-105 inline-flex items-center gap-2"
              >
                {t("landing.ctaBtn1")} <ArrowRight size={20} />
              </button>
              <button className="border-2 border-green-600 text-green-600 px-10 py-4 rounded-xl font-semibold text-lg hover:bg-green-50 transition">
                {t("landing.ctaBtn2")}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ============ FOOTER ============ */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <ShieldCheck className="w-8 h-8 text-green-400" />
                <span className="font-bold text-xl">Smart KLA Medan</span>
              </div>
              <p className="text-gray-400 text-sm">
                {t("landing.footerDesc")}
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t("landing.footerContact")}</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>📞 (061) 1234567</li>
                <li>✉️ ppa@medan.go.id</li>
                <li>📍 Jl. Kapten Maulana Lubis No. 8, Medan</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">{t("landing.footerLinks")}</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>
                  <button
                    onClick={() => scrollToSection("home")}
                    className="hover:text-white transition"
                  >
                    {t("landing.navHome")}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("features")}
                    className="hover:text-white transition"
                  >
                    {t("landing.navFeatures")}
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => scrollToSection("impact")}
                    className="hover:text-white transition"
                  >
                    {t("landing.navImpact")}
                  </button>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Layanan Darurat</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li>📞 Sahabat Anak: 1500-XXX</li>
                <li>📞 PPA Medan: 0811-XXX-XXXX</li>
                <li>📞 Polisi: 110</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p>
              © 2024 Smart KLA Medan - Dinas Pemberdayaan Perempuan dan
              Perlindungan Anak Kota Medan
            </p>
            <p className="text-xs mt-1">
              {t("landing.heroTitle2")}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
