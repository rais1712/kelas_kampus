import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { supabase } from "@/lib/supabase";

export default function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState<any>(null);
  const [editing, setEditing] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [school, setSchool] = useState("");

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
        const user = json.data ?? json.user ?? null;
        setProfile(user);
        // populate edit fields
        const metaName = user?.user_metadata?.full_name ?? user?.full_name ?? "";
        setFullName(metaName);
        setPhone(user?.phone ?? "");
        setSchool(user?.school ?? "");
      } catch (e) {
        localStorage.removeItem("sb_token");
        navigate("/signin");
      }
    };
    load();
  }, [navigate]);

  const handleEdit = () => {
    setEditing(true);
  };

  const handleSave = async () => {
    try {
      // attempt to upsert profile row
      const userId = profile?.user?.id ?? profile?.id ?? null;
      if (!userId) throw new Error("User ID not found");

      const payload: any = { id: userId, full_name: fullName, phone, school, updated_at: new Date() };
      await supabase.from("profiles").upsert(payload, { returning: "minimal" });

      // update local state
      setProfile((p: any) => {
        const copy = { ...p };
        if (copy.user) copy.user.user_metadata = { ...(copy.user.user_metadata || {}), full_name: fullName };
        copy.full_name = fullName;
        copy.phone = phone;
        copy.school = school;
        return copy;
      });

      setEditing(false);
    } catch (err: any) {
      console.error(err);
      alert(err?.message || "Gagal menyimpan profil");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E6F3FF] to-[#F8FBFF] flex items-start justify-center p-6 md:p-12">
      <div className="w-full max-w-[1100px] mt-8 bg-transparent">
        <div className="text-center mb-6">
          <h2 className="text-[28px] md:text-[30px] font-bold text-[#1D293D]">Profil Akun</h2>
          <p className="text-[13px] text-[#62748E]">Kelola informasi akunmu dan preferensi pengguna.</p>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-6 md:p-8 border border-[#EEF6FB] max-w-[760px] mx-auto">
          <div className="flex flex-col items-center gap-3 mb-4">
            <div className="w-20 h-20 rounded-full bg-gradient-to-b from-[#89B0C7] to-[#89B1C7] flex items-center justify-center">
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/00e767a086f506c449b1a0677aa1455acdeff93b?width=96" alt="avatar" className="w-12 h-12 rounded-full" />
            </div>
            <div className="text-sm text-[#62748E]">Ubah Foto</div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-semibold text-[#1D293D]">Nama Lengkap</label>
              {editing ? (
                <Input value={fullName} onChange={(e) => setFullName(e.target.value)} className="mt-2 h-10" />
              ) : (
                <div className="mt-2 h-10 rounded-md bg-[#F1F5F9] flex items-center px-3">{profile?.user?.user_metadata?.full_name ?? profile?.full_name ?? "-"}</div>
              )}
            </div>

            <div>
              <label className="text-[11px] font-semibold text-[#1D293D]">Email</label>
              <div className="mt-2 h-10 rounded-md bg-[#F1F5F9] flex items-center px-3">{profile?.user?.email ?? profile?.email ?? "-"}</div>
            </div>

            <div>
              <label className="text-[11px] font-semibold text-[#1D293D]">Nomor HP</label>
              {editing ? (
                <Input value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-2 h-10" />
              ) : (
                <div className="mt-2 h-10 rounded-md bg-[#F1F5F9] flex items-center px-3">{profile?.phone ?? "-"}</div>
              )}
            </div>

            <div>
              <label className="text-[11px] font-semibold text-[#1D293D]">Asal Sekolah</label>
              {editing ? (
                <Input value={school} onChange={(e) => setSchool(e.target.value)} className="mt-2 h-10" />
              ) : (
                <div className="mt-2 h-10 rounded-md bg-[#F1F5F9] flex items-center px-3">{profile?.school ?? "-"}</div>
              )}
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            {!editing ? (
              <Button onClick={handleEdit} className="bg-[#295782] text-white">Edit Profil</Button>
            ) : (
              <div className="flex gap-3">
                <Button onClick={() => setEditing(false)} className="bg-[#E5E7EB] text-[#314158]">Batal</Button>
                <Button onClick={handleSave} className="bg-[#00A63E] text-white">Selesai</Button>
              </div>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 border border-[#EEF6FB] max-w-[760px] mx-auto mt-6">
          <h3 className="text-[14px] font-semibold text-[#1D293D] mb-3">Pengaturan Akun</h3>

          <div className="space-y-3">
            <button className="w-full text-left flex items-start gap-3 p-3 rounded-md hover:bg-gray-50">
              <div className="w-9 h-9 rounded-md bg-[#EFF6FF] flex items-center justify-center">����</div>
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
    </div>
  );
}
