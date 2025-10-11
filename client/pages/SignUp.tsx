import React, { useState } from "react";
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
    <div className="min-h-screen bg-white flex items-center justify-center">
      <div className="w-full max-w-[1363px] flex">
        <div className="w-[748px] h-screen flex items-center">
          <div className="w-full max-w-[440px] mx-16">
            <div className="flex items-center gap-3 mt-24">
              <img src="https://api.builder.io/api/v1/image/assets/TEMP/cd29a1bb4ee64d2c759d10c5ada6f54526470e68?width=52" alt="logo" className="w-6 h-6 rounded-full" />
              <span className="font-semibold text-[13px]">KelasKampus</span>
            </div>

            <h1 className="text-[45px] font-extrabold text-black mt-10 leading-tight">Selamat Datang</h1>
            <p className="text-[12px] text-[#243044] mt-4">Daftar Sekarang untuk Mematangkan Persiapan SNBT</p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-4">
              <Input
                type="text"
                placeholder="Masukkan Nama"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="h-[42px] rounded-[10px] border-[1.5px] border-[#CEDEE8] text-[13px] placeholder:text-black/30"
              />

              <div className="relative">
                <Input
                  type="email"
                  placeholder="Masukkan Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-[42px] rounded-[10px] border-[1.5px] border-[#CEDEE8] text-[13px] placeholder:text-black/30 pr-10"
                />
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-black/30" />
              </div>

              <div className="relative">
                <Input
                  type="password"
                  placeholder="Masukkan Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-[42px] rounded-[10px] border-[1.5px] border-[#CEDEE8] text-[13px] placeholder:text-black/30 pr-10"
                />
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-5 text-black/30" />
              </div>

              <div className="relative">
                <Input
                  type="password"
                  placeholder="Konfirmasi Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="h-[42px] rounded-[10px] border-[1.5px] border-[#CEDEE8] text-[13px] placeholder:text-black/30 pr-10"
                />
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-5 text-black/30" />
              </div>

              <Button type="submit" className="w-full h-[48px] rounded-[10px] bg-[#295782] text-white text-[15px] font-medium">Daftar</Button>

              <div className="relative">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-black/10"></div>
                </div>
                <div className="relative flex justify-center text-[12px]">
                  <span className="bg-white px-3 text-black/70">atau</span>
                </div>
              </div>

              <Button type="button" onClick={() => { window.location.href = '/api/auth/google?redirect_to=' + encodeURIComponent(window.location.origin + '/auth/callback'); }} className="w-full h-[48px] rounded-[10px] bg-[#E6F3FF] text-black text-[15px] font-medium flex items-center justify-center gap-3">
                <img src="https://api.builder.io/api/v1/image/assets/TEMP/5b671b08a69c3239dbacea574800efdbaf1d6e11?width=40" alt="google" className="w-5 h-5" />
                Daftar dengan Akun Google
              </Button>

              <div className="mt-6 text-[11px]">
                Sudah punya akun? <Link to="/signin" className="font-bold text-[#295782]">Masuk Sekarang</Link>
              </div>
            </form>
          </div>
        </div>

        <div className="w-[615px] h-screen hidden lg:block">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/47deff871a056c6d8b24f4af0e03461085f838ae?width=1230"
            alt="hero"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
