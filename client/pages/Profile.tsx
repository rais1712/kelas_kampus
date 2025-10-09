import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const token = localStorage.getItem("sb_token");
        if (!token) {
          navigate("/signin");
          return;
        }
        const res = await fetch("/api/auth/me", { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) {
          localStorage.removeItem("sb_token");
          navigate("/signin");
          return;
        }
        const json = await res.json();
        setProfile(json.data ?? json.user ?? null);
      } catch (e) {
        localStorage.removeItem("sb_token");
        navigate("/signin");
      }
    };
    load();
  }, [navigate]);

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-6 md:p-12">
      <div className="w-full max-w-[1100px] bg-white rounded-2xl shadow-2xl border border-[#E8EEF5] overflow-hidden">
        {/* Header: reuse simple header */}
        <header className="bg-white/95 border-b border-[#E2E8F0] px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-b from-[#89B0C7] to-[#89B1C7] shadow-lg flex items-center justify-center relative">
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/056e44ae50afd87b86caf37ee90c602560068704?width=112" alt="Logo" className="w-14 h-14 rounded-full absolute -left-1 -top-1" />
            </div>
            <div>
              <h1 className="text-[16px] font-bold text-[#1D293D]">Kelas Kampus</h1>
              <p className="text-[12px] text-[#62748E]">Tryout Indonesia</p>
            </div>
          </div>
        </header>

        <main className="p-8 md:p-10">
          <div className="text-center mb-6">
            <h2 className="text-[26px] font-bold text-[#1D293D]">Profil Akun</h2>
            <p className="text-[13px] text-[#62748E]">Kelola informasi akunmu dan preferensi pengguna.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="bg-white rounded-xl shadow p-6 border border-[#EEF2F6]">
              <div className="flex flex-col items-center gap-3 mb-4">
                <div className="w-16 h-16 rounded-full bg-gradient-to-b from-[#89B0C7] to-[#89B1C7] flex items-center justify-center">
                  <img src="https://api.builder.io/api/v1/image/assets/TEMP/00e767a086f506c449b1a0677aa1455acdeff93b?width=96" alt="avatar" className="w-12 h-12 rounded-full" />
                </div>
                <div className="text-sm text-[#62748E]">Ubah Foto</div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-semibold text-[#1D293D]">Nama Lengkap</label>
                  <div className="mt-2 h-10 rounded-md bg-[#F1F5F9] flex items-center px-3">{profile?.user?.user_metadata?.full_name ?? profile?.full_name ?? "-"}</div>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-[#1D293D]">Email</label>
                  <div className="mt-2 h-10 rounded-md bg-[#F1F5F9] flex items-center px-3">{profile?.user?.email ?? profile?.email ?? "-"}</div>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-[#1D293D]">Nomor HP</label>
                  <div className="mt-2 h-10 rounded-md bg-[#F1F5F9] flex items-center px-3">{profile?.phone ?? "-"}</div>
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-[#1D293D]">Asal Sekolah</label>
                  <div className="mt-2 h-10 rounded-md bg-[#F1F5F9] flex items-center px-3">{profile?.school ?? "-"}</div>
                </div>
              </div>

              <div className="mt-6 flex justify-start">
                <Button className="bg-[#295782] text-white">Edit Profil</Button>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow p-6 border border-[#EEF2F6]">
              <h3 className="text-[14px] font-semibold text-[#1D293D] mb-3">Pengaturan Akun</h3>

              <div className="space-y-3">
                <button className="w-full text-left flex items-start gap-3 p-3 rounded-md hover:bg-gray-50">
                  <div className="w-9 h-9 rounded-md bg-[#EFF6FF] flex items-center justify-center">🔒</div>
                  <div>
                    <div className="font-semibold text-sm text-[#1D293D]">Ganti Password</div>
                    <div className="text-xs text-[#62748E]">Ubah kata sandi akun Anda</div>
                  </div>
                </button>

                <button className="w-full text-left flex items-start gap-3 p-3 rounded-md hover:bg-gray-50">
                  <div className="w-9 h-9 rounded-md bg-[#EFF6FF] flex items-center justify-center">⚙️</div>
                  <div>
                    <div className="font-semibold text-sm text-[#1D293D]">Kelola Keamanan Akun</div>
                    <div className="text-xs text-[#62748E]">Atur keamanan dan verifikasi</div>
                  </div>
                </button>

                <button className="w-full text-left flex items-start gap-3 p-3 rounded-md hover:bg-gray-50">
                  <div className="w-9 h-9 rounded-md bg-[#FEF2F2] flex items-center justify-center">🗑️</div>
                  <div>
                    <div className="font-semibold text-sm text-[#E7000B]">Hapus Akun</div>
                    <div className="text-xs text-[#62748E]">Hapus akun secara permanen</div>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
