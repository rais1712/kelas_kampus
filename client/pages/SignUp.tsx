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
      // signup may require email confirmation; attempt to navigate to signin
      alert("Pendaftaran berhasil. Silakan cek email jika perlu konfirmasi. Anda akan diarahkan ke halaman masuk.");
      navigate("/signin");
    } catch (err: any) {
      console.error(err);
      alert(err.message || "Signup error");
    }
  };

  const handleGoogleSignUp = () => {
    console.log("Sign up with Google");
  };

  return (
    <div className="min-h-screen bg-[#89B0C7] flex items-center justify-center p-4 md:p-8 lg:p-12">
      <div className="w-full max-w-[1363px] bg-white rounded-lg overflow-hidden shadow-xl flex flex-col md:flex-row">
        {/* Left side - Form */}
        <div className="w-full md:w-[55%] p-8 md:p-12 lg:p-16 flex flex-col">
          {/* Logo */}
          <div className="flex items-center gap-2 mb-8 md:mb-12">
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
          <p className="text-[12px] text-black mb-8">
            Daftar Sekarang untuk Mematangkan Persiapan SNBT
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="flex-1 flex flex-col">
            <div className="space-y-4 mb-8">
              {/* Name Input */}
              <div>
                <Input
                  type="text"
                  placeholder="Masukkan Nama"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="h-[42px] rounded-[10px] border-[1.5px] border-[#CEDEE8] text-[13px] placeholder:text-black/27"
                />
              </div>

              {/* Email Input */}
              <div className="relative">
                <Input
                  type="email"
                  placeholder="Masukkan Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="h-[42px] rounded-[10px] border-[1.5px] border-[#CEDEE8] text-[13px] placeholder:text-black/27 pr-10"
                />
                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-black/30" />
              </div>

              {/* Password Input */}
              <div className="relative">
                <Input
                  type="password"
                  placeholder="Masukkan Password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-[42px] rounded-[10px] border-[1.5px] border-[#CEDEE8] text-[13px] placeholder:text-black/27 pr-10"
                />
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-5 text-black/30" />
              </div>

              {/* Confirm Password Input */}
              <div className="relative">
                <Input
                  type="password"
                  placeholder="Konfirmasi Password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  className="h-[42px] rounded-[10px] border-[1.5px] border-[#CEDEE8] text-[13px] placeholder:text-black/27 pr-10"
                />
                <Lock className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-5 text-black/30" />
              </div>
            </div>

            {/* Sign Up Button */}
            <Button
              type="submit"
              className="w-full h-[48px] rounded-[10px] bg-[#295782] hover:bg-[#295782]/90 text-white text-[15px] font-medium mb-6"
            >
              Daftar
            </Button>

            {/* Divider */}
            <div className="relative mb-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-black/50"></div>
              </div>
              <div className="relative flex justify-center text-[12px]">
                <span className="bg-white px-3 text-black/74 font-light">
                  atau
                </span>
              </div>
            </div>

            {/* Google Sign Up */}
            <Button
              type="button"
              onClick={() => { window.location.href = '/api/auth/google?redirect_to=' + encodeURIComponent(window.location.origin + '/auth/callback'); }}
              className="w-full h-[48px] rounded-[10px] bg-[#89B1C7]/50 hover:bg-[#89B1C7]/60 text-black text-[15px] font-medium flex items-center justify-center gap-3"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.9895 10.1871C19.9895 9.36767 19.9214 8.76973 19.7742 8.14966H10.1992V11.848H15.8195C15.7062 12.7671 15.0943 14.1512 13.7346 15.0813L13.7155 15.2051L16.7429 17.4969L16.9527 17.5174C18.8789 15.7789 19.9895 13.221 19.9895 10.1871Z"
                  fill="#4285F4"
                />
                <path
                  d="M10.1993 19.9313C12.9527 19.9313 15.2643 19.0454 16.9527 17.5174L13.7346 15.0813C12.8734 15.6682 11.7176 16.0779 10.1993 16.0779C7.50243 16.0779 5.21352 14.3395 4.39759 11.9366L4.27799 11.9465L1.13003 14.3273L1.08887 14.4391C2.76588 17.6945 6.21061 19.9313 10.1993 19.9313Z"
                  fill="#34A853"
                />
                <path
                  d="M4.39748 11.9366C4.18219 11.3166 4.05759 10.6521 4.05759 9.96565C4.05759 9.27909 4.18219 8.61473 4.38615 7.99466L4.38045 7.8626L1.19304 5.44366L1.08875 5.49214C0.397576 6.84305 0.000976562 8.36008 0.000976562 9.96565C0.000976562 11.5712 0.397576 13.0882 1.08875 14.4391L4.39748 11.9366Z"
                  fill="#FBBC05"
                />
                <path
                  d="M10.1993 3.85336C12.1142 3.85336 13.406 4.66168 14.1425 5.33718L17.0207 2.59107C15.253 0.985496 12.9527 0 10.1993 0C6.2106 0 2.76588 2.23672 1.08887 5.49214L4.38626 7.99466C5.21352 5.59183 7.50242 3.85336 10.1993 3.85336Z"
                  fill="#EB4335"
                />
              </svg>
              Daftar dengan Akun Google
            </Button>

            {/* Sign In Link */}
            <div className="mt-6 md:mt-8 text-center">
              <p className="text-[11px] tracking-tight">
                Sudah punya akun?{" "}
                <Link to="/signin" className="font-bold text-[#295782]">
                  Masuk Sekarang
                </Link>
              </p>
            </div>
          </form>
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
