import { useState } from "react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, FileText, CheckCircle, Clock, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/lib/supabase";

export default function Dashboard() {
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [activities, setActivities] = useState<any[]>([]);
  const [tryoutCount, setTryoutCount] = useState<number | null>(null);

  useEffect(() => {
    // Check session via backend placeholder endpoint
    const load = async () => {
      try {
        const token = localStorage.getItem("sb_token");
        if (!token) {
          window.location.href = "/signin";
          return;
        }

        const meRes = await fetch("/api/auth/me", {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!meRes.ok) {
          localStorage.removeItem("sb_token");
          window.location.href = "/signin";
          return;
        }

        // fetch tryout count (results table) and recent activities (activities or tryouts)
        try {
          const respCount = await fetch("/api/fake-count");
          // keep placeholder: tryoutCount remains null if not available
        } catch (e) {
          // ignore
        }

        try {
          // try to fetch recent activities from backend via supabase fallback endpoint
          const activitiesResp = await fetch("/api/demo");
          // we will still attempt to fetch from supabase directly if needed (already implemented earlier)
        } catch (e) {
          // ignore
        }
      } catch (err) {
        localStorage.removeItem("sb_token");
        window.location.href = "/signin";
      }

      // after session check, attempt to fetch activities directly from Supabase as before
      try {
        // try to get count from 'results' table
        const { count } = await supabase.from("results").select("id", { head: true, count: "exact" });
        if (typeof count === "number") {
          setTryoutCount(count);
        }
      } catch (e) {
        // ignore
      }

      try {
        // try to fetch recent activities from 'activities' table first
        let resp = await supabase.from("activities").select("*").order("created_at", { ascending: false }).limit(6);
        if (resp.error || !resp.data) {
          // fallback to 'tryouts' table
          resp = await supabase.from("tryouts").select("*").order("created_at", { ascending: false }).limit(6);
        }

        const rows = resp.data ?? [];
        const mapped = rows.map((r: any, idx: number) => {
          const title = r.title || r.name || r.tryout_name || "Tryout";
          const created = r.created_at || r.started_at || r.updated_at || null;
          const date = created ? humanizeDate(created) : "-";
          const status = r.status || (r.progress && r.progress < 100 ? "Berlangsung" : "Selesai");
          const score = r.score ? `Skor: ${r.score}` : r.progress ? `Progress: ${r.progress}%` : "";
          const iconBg = idx === 0 ? "linear-gradient(135deg, rgba(0, 0, 0, 0.00) 0%, #A4F4CF 100%)" : "linear-gradient(135deg, rgba(0, 0, 0, 0.00) 0%, #FFD6A7 100%)";
          const icon = idx === 0 ? <CheckCircle className="w-6 h-6 text-[#334155]" /> : <Clock className="w-6 h-6 text-[#334155]" />;
          const action = status === "Selesai" ? "Review Hasil" : "Lanjutkan";
          return {
            id: r.id ?? idx,
            title,
            date,
            status,
            statusColor: status === "Selesai" ? "bg-[#89B1C7]" : "bg-[#F3F4F6] border border-[#E5E7EB] text-[#314158]",
            score,
            iconBg,
            icon,
            action,
          };
        });

        setActivities(mapped.length ? mapped : [
          {
            id: 1,
            title: "Tryout UTBK 2024 - Tes Potensi Skolastik",
            date: "2 hari yang lalu",
            status: "Selesai",
            statusColor: "bg-[#89B1C7]",
            score: "Skor: 85",
            iconBg: "linear-gradient(135deg, rgba(0, 0, 0, 0.00) 0%, #A4F4CF 100%)",
            icon: <CheckCircle className="w-6 h-6 text-[#334155]" />,
            action: "Review Hasil",
          },
          {
            id: 2,
            title: "Tryout UTBK 2024 - Literasi Bahasa Indonesia",
            date: "5 hari yang lalu",
            status: "Berlangsung",
            statusColor: "bg-[#F3F4F6] border border-[#E5E7EB] text-[#314158]",
            score: "Progress: 60%",
            iconBg: "linear-gradient(135deg, rgba(0, 0, 0, 0.00) 0%, #FFD6A7 100%)",
            icon: <Clock className="w-6 h-6 text-[#334155]" />,
            action: "Lanjutkan",
          },
        ]);
      } catch (err) {
        // ignore and keep defaults
      }
    };

    load();
  }, []);

  function humanizeDate(dateStr: string) {
    try {
      const d = new Date(dateStr);
      const diff = Date.now() - d.getTime();
      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      if (days === 0) return "Hari ini";
      if (days === 1) return "1 hari yang lalu";
      return `${days} hari yang lalu`;
    } catch (e) {
      return "-";
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E6F3FF] to-[#F8FBFF] flex items-center justify-center p-4 md:p-8">
      <div className="w-full max-w-[1363px] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        {/* Header */}
        <header className="bg-white/95 border-b border-[#E2E8F0] px-6 md:px-12 py-4 md:py-5 flex items-center justify-between relative">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-b from-[#89B0C7] to-[#89B1C7] shadow-lg flex items-center justify-center relative">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/056e44ae50afd87b86caf37ee90c602560068704?width=112"
                alt="Logo"
                className="w-14 h-14 rounded-full absolute -left-1 -top-1"
              />
            </div>
            <div>
              <h1 className="text-[16px] font-bold text-[#1D293D]">Kelas Kampus</h1>
              <p className="text-[12px] text-[#62748E]">Tryout Indonesia</p>
            </div>
          </div>

          <div className="relative">
            <button
              onClick={() => setShowProfileMenu(!showProfileMenu)}
              className="flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-b from-[#89B0C7] to-[#89B1C7] shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
                <span className="text-[12px] font-semibold text-[#89B0C7]">JA</span>
              </div>
              <span className="text-[14px] text-white hidden md:inline">Jakk Here</span>
              <ChevronDown className="w-3 h-3 text-white" />
            </button>

            {showProfileMenu && (
              <div className="absolute right-0 top-full mt-2 w-[200px] bg-white rounded-2xl border border-[#F3F4F6] shadow-2xl py-2 z-50">
                <Link
                  to="/"
                  className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors"
                >
                  <span className="text-[20px]">🏠</span>
                  <span className="text-[14px] text-[#1D293D]">Landing Page</span>
                </Link>
                <button className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors w-full">
                  <span className="text-[20px]">👤</span>
                  <span className="text-[14px] text-[#1D293D]">Akun</span>
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 px-6 md:px-12 py-6 md:py-8 space-y-6">
          {/* Hero Banner */}
          <div className="relative h-[160px] rounded-3xl bg-gradient-to-b from-[#89B0C7] to-[#6B94B5] shadow-2xl overflow-hidden p-6 md:p-8 flex items-center justify-between">
            {/* Decorative circles */}
            <div className="absolute w-16 h-16 rounded-full bg-white/10 top-4 right-[40%]"></div>
            <div className="absolute w-8 h-8 rounded-full bg-white/20 bottom-7 right-[45%]"></div>
            <div className="absolute w-4 h-4 rounded-full bg-white/30 top-20 left-4"></div>

            <div className="relative z-10 flex-1 max-w-[520px]">
              <h2 className="text-[24px] md:text-[30px] font-bold text-white mb-2">
                Selamat Datang, Jakk!
              </h2>
              <p className="text-[14px] md:text-[16px] text-white/90 mb-4">
                Siap lanjut tryout hari ini? Mari mulai persiapan UTBK terbaikmu!
              </p>
              <Button className="bg-white text-[#89B0C7] font-semibold px-6 py-2 rounded-2xl shadow-lg hover:bg-white/95">
                Mulai Tryout
              </Button>
            </div>

            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/ab9e7e72930d26b30d78c7d637c199045db33620?width=320"
              alt="Students studying"
              className="hidden lg:block w-[160px] h-[112px] rounded-2xl shadow-lg"
            />
          </div>

          {/* Stats Card */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-[626px] h-[120px] rounded-2xl bg-gradient-to-b from-[#16A34A] to-[#15803D] shadow-xl p-6 overflow-hidden">
              {/* Decorative circles */}
              <div className="absolute w-24 h-24 rounded-full bg-white/10 -top-6 left-[45%]"></div>
              <div className="absolute w-16 h-16 rounded-full bg-white/10 -bottom-4 -left-4"></div>

              <div className="relative z-10 flex items-center justify-between">
                <div>
                  <div className="text-[36px] font-bold text-white mb-1">5</div>
                  <div className="text-[16px] text-white/90">Tryout yang telah diikuti</div>
                  <div className="flex items-center gap-2 mt-2">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                      <path
                        d="M10.3181 8.59334L11.3281 14.2773C11.3394 14.3443 11.33 14.4131 11.3012 14.4745C11.2723 14.536 11.2254 14.5871 11.1667 14.6212C11.108 14.6553 11.0403 14.6706 10.9726 14.6651C10.905 14.6597 10.8406 14.6337 10.7881 14.5907L8.40141 12.7993C8.28619 12.7133 8.14623 12.6668 8.00241 12.6668C7.85859 12.6668 7.71863 12.7133 7.60341 12.7993L5.21274 14.59C5.16029 14.633 5.09599 14.6589 5.02841 14.6644C4.96083 14.6698 4.89319 14.6546 4.83452 14.6206C4.77585 14.5866 4.72893 14.5356 4.70002 14.4742C4.67112 14.4129 4.6616 14.3442 4.67274 14.2773L5.68208 8.59334"
                        stroke="white"
                        strokeOpacity="0.8"
                        strokeWidth="1.33333"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M8 9.33333C10.2091 9.33333 12 7.54247 12 5.33333C12 3.12419 10.2091 1.33333 8 1.33333C5.79086 1.33333 4 3.12419 4 5.33333C4 7.54247 5.79086 9.33333 8 9.33333Z"
                        stroke="white"
                        strokeOpacity="0.8"
                        strokeWidth="1.33333"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    <span className="text-[14px] text-white/80">Terus semangat belajar!</span>
                  </div>
                </div>

                <div className="w-12 h-12 rounded-2xl bg-white/20 shadow-lg flex items-center justify-center">
                  <FileText className="w-6 h-6 text-white" />
                </div>
              </div>
            </div>
          </div>

          {/* Activity & Tryout Info */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Recent Activity */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-[20px] font-bold text-[#1D293D]">Aktivitas Terakhir</h3>

              <div className="space-y-4">
                {activities.map((activity) => (
                  <div
                    key={activity.id}
                    className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 flex items-center justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-2xl shadow-sm flex items-center justify-center"
                        style={{ background: activity.iconBg }}
                      >
                        {activity.icon}
                      </div>

                      <div>
                        <h4 className="text-[14px] font-semibold text-[#1D293D] mb-1">
                          {activity.title}
                        </h4>
                        <div className="flex items-center gap-2 text-[12px]">
                          <span className="text-[#62748E]">{activity.date}</span>
                          <span
                            className={`px-2 py-0.5 rounded-lg text-[10px] ${activity.statusColor}`}
                          >
                            {activity.status}
                          </span>
                          <span className="text-[#314158] font-semibold">{activity.score}</span>
                        </div>
                      </div>
                    </div>

                    <button className="flex items-center gap-1 text-[12px] text-[#89B0C7] font-medium hover:underline">
                      {activity.action}
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Tryout Info Card */}
            <div className="bg-white rounded-2xl shadow-lg p-6 flex flex-col items-center text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-[#89B0C7]/10 shadow-lg flex items-center justify-center">
                <FileText className="w-8 h-8 text-[#89B1C7]" />
              </div>
              <p className="text-[16px] text-[#45556C]">Lihat dan mulai tryout terbaru</p>
              <Button className="w-full bg-[#295782] hover:bg-[#295782]/90 text-white font-semibold rounded-2xl shadow-lg">
                Lihat Semua Tryout
              </Button>
            </div>
          </div>
        </main>

        {/* Footer */}
        <footer className="bg-gradient-to-b from-[#F8FAFC] to-[#F1F5F9]/50 border-t border-[#E2E8F0] px-6 md:px-12 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-[14px] text-[#45556C]">
            <p>© 2025 Kelas Kampus. Semua hak cipta dilindungi.</p>
            <div className="flex items-center gap-6">
              <button className="hover:text-[#295782]">Bantuan</button>
              <button className="hover:text-[#295782]">Kebijakan Privasi</button>
              <button className="hover:text-[#295782]">Syarat Layanan</button>
              <button className="hover:text-[#295782]">Kontak</button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
