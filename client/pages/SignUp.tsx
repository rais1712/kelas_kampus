import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Lock, Mail } from "lucide-react";

export default function SignUp() {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (password !== confirmPassword) {
      alert("Password dan konfirmasi tidak sama");
      return;
    }

    try {
      const res = await fetch("/api/auth/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password, full_name: name }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Signup failed");
      alert("Pendaftaran berhasil. Silakan cek email jika perlu konfirmasi. Anda akan diarahkan ke halaman masuk.");
      navigate("/signin");
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Signup error");
    }
  };

  return (
    <div className="h-screen bg-[#89B0C7] flex items-center justify-center p-8 overflow-hidden">
      <div className="w-full max-w-[1000px] h-[90vh] bg-white rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row border border-[#E8EEF5]">
        {/* Left side - Form */}
        <div className="w-full md:w-[55%] p-10 flex flex-col overflow-y-auto">
          <div className="flex items-center gap-2 mb-8">
            <div className="w-[34px] h-[34px] rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            <span className="text-[13px] font-bold">KelasKampus</span>
          </div>

          <h1 className="text-[36px] font-bold text-black mb-2 leading-tight">Selamat Datang</h1>
          <p className="text-[13px] text-black/75 mb-6">Daftar Sekarang untuk Mematangkan Persiapan SNBT</p>

          <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
            <div className="space-y-4 mb-5">
              <Input
                type="text"
                placeholder="Masukkan Nama"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-[44px] rounded-[10px] border-[1.5px] border-[#CEDEE8] text-[13px] placeholder:text-black/30"
              />

              <div className="relative">
                <Input
                  type="email"
                  placeholder="Masukkan Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-[44px] rounded-[10px] border-[1.5px] border-[#CEDEE8] text-[13px] placeholder:text-black/30 pr-10"
                />
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-black/30" />
              </div>

              <div className="relative">
                <Input
                  type="password"
                  placeholder="Masukkan Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-[44px] rounded-[10px] border-[1.5px] border-[#CEDEE8] text-[13px] placeholder:text-black/30 pr-10"
                />
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-5 text-black/30" />
              </div>

              <div className="relative">
                <Input
                  type="password"
                  placeholder="Konfirmasi Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="h-[44px] rounded-[10px] border-[1.5px] border-[#CEDEE8] text-[13px] placeholder:text-black/30 pr-10"
                />
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-5 text-black/30" />
              </div>
            </div>

            <Button type="submit" className="w-full h-[48px] rounded-[10px] bg-[#295782] hover:bg-[#295782]/90 text-white text-[15px] font-medium mb-4">Daftar</Button>

            <div className="relative mb-4">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-black/10"></div>
              </div>
              <div className="relative flex justify-center text-[12px]">
                <span className="bg-white px-3 text-black/70">atau</span>
              </div>
            </div>

            <Button type="button" onClick={() => { window.location.href = '/api/auth/google?redirect_to=' + encodeURIComponent(window.location.origin + '/auth/callback'); }} className="w-full h-[48px] rounded-[10px] bg-[#89B1C7]/50 hover:bg-[#89B1C7]/60 text-black text-[15px] font-medium flex items-center justify-center gap-3 mb-8">Daftar dengan Akun Google</Button>

            <div className="text-center">
              <p className="text-[13px] tracking-tight">Sudah punya akun? <Link to="/signin" className="font-bold text-[#295782]">Masuk Sekarang</Link></p>
            </div>
          </form>
        </div>

        <div className="hidden lg:flex lg:w-[45%] items-center justify-center p-6 bg-gradient-to-br from-[#89B0C7]/5 to-[#89B1C7]/10">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/47deff871a056c6d8b24f4af0e03461085f838ae?width=800"
            alt="Student studying"
            className="w-full max-w-[380px] h-auto object-cover rounded-xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
}