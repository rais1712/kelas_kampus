import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

export default function SignIn() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch("/api/auth/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const json = await res.json();
      if (!res.ok) throw new Error(json?.error || "Signin failed");
      // json.data contains session
      const session = json.data?.session ?? json.data;
      if (session?.access_token) {
        localStorage.setItem("sb_token", session.access_token);
      }
      navigate("/dashboard");
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Login error");
    }
  };

  const handleGoogleSignIn = () => {
    console.log("Sign in with Google");
  };

  return (
    <div className="min-h-screen bg-[#89B0C7] flex items-center justify-center p-4 md:p-8 lg:p-12">
      <div className="w-full max-w-[1363px] bg-white rounded-lg overflow-hidden shadow-xl flex flex-col md:flex-row">
        {/* Left side - Form */}
        <div className="w-full md:w-[55%] p-8 md:p-12 lg:p-16 flex flex-col">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-12 md:mb-16">
            <div className="w-[26px] h-[22px] rounded-full bg-gradient-to-br from-pink-400 to-purple-500 flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
            <span
              className="text-[13px] font-bold"
              style={{ fontFamily: "Lora, serif" }}
            >
              KelasKampus
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-[32px] md:text-[45px] font-bold text-black mb-3 leading-tight">
            Selamat Datang
          </h1>
          <p className="text-[12px] text-black mb-8 md:mb-10">
            Masuk untuk Mulai Persiapan SNBT Anda
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
            <div className="space-y-4 mb-4">
              {/* Email Input */}
              <div>
                <Input
                  type="email"
                  placeholder="Masukkan Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-[42px] rounded-[10px] border-[1.5px] border-[#CEDEE8] text-[13px] placeholder:text-black/27"
                />
              </div>

              {/* Password Input */}
              <div>
                <Input
                  type="password"
                  placeholder="Masukkan Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-[42px] rounded-[10px] border-[1.5px] border-[#CEDEE8] text-[13px] placeholder:text-black/27"
                />
              </div>
            </div>

            {/* Remember me & Forgot password */}
            <div className="flex items-center justify-between mb-8 md:mb-12">
              <div className="flex items-center gap-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) =>
                    setRememberMe(checked as boolean)
                  }
                  className="w-[17px] h-[17px] data-[state=checked]:bg-[#295782] data-[state=checked]:border-[#295782]"
                />
                <label
                  htmlFor="remember"
                  className="text-[10px] text-black/58 font-medium cursor-pointer"
                >
                  Remember me
                </label>
              </div>
              <Link
                to="/forgot-password"
                className="text-[10px] text-black font-medium"
              >
                Forgot Password?
              </Link>
            </div>

            {/* Login Button */}
            <Button
              type="submit"
              className="w-full h-[48px] rounded-[10px] bg-[#295782] hover:bg-[#295782]/90 text-white text-[17px] font-medium mb-8"
            >
              Masuk
            </Button>

            {/* Divider */}
            <div className="relative mb-8">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-black/50"></div>
              </div>
              <div className="relative flex justify-center text-[12px]">
                <span className="bg-white px-3 text-black/74 font-light">
                  atau
                </span>
              </div>
            </div>

            {/* Google Sign In */}
            <Button
              type="button"
              onClick={() => { window.location.href = '/api/auth/google?redirect_to=' + encodeURIComponent(window.location.origin + '/auth/callback'); }}
              className="w-full h-[48px] rounded-[10px] bg-[#89B1C7] hover:bg-[#89B1C7]/90 text-white text-[17px] font-medium"
            >
              Masuk dengan Akun Google
            </Button>

            {/* Sign Up Link (mobile only) */}
            <div className="mt-auto pt-8 text-center md:hidden">
              <p className="text-[11px]">
                Belum punya akun?{" "}
                <Link to="/signup" className="font-bold text-[#295782]">
                  Daftar Sekarang
                </Link>
              </p>
            </div>
          </form>

          {/* Sign Up Link (desktop) */}
          <div className="mt-6 hidden md:flex items-center justify-start">
            <p className="text-[12px]">
              Belum punya akun?{" "}
              <Link to="/signup" className="font-bold text-[#295782]">
                Daftar Sekarang
              </Link>
            </p>
          </div>
        </div>

        {/* Right side - Image */}
        <div className="hidden md:block w-[45%] relative">
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/47deff871a056c6d8b24f4af0e03461085f838ae?width=1230"
            alt="Student studying"
            className="w-full h-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
