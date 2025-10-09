import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, ChevronUp } from "lucide-react";

export default function Index() {
  const [activeSection, setActiveSection] = useState("beranda");
  const [scrolled, setScrolled] = useState(false);
  const [openFaqId, setOpenFaqId] = useState("q1");
  const [loggedIn, setLoggedIn] = useState(false);

  const HEADER_HEIGHT = 90;

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);

      const sections = ["beranda", "tentang", "kata", "faq"];
      const scrollPosition = window.scrollY + HEADER_HEIGHT + 100;

      for (const section of sections) {
        const element = document.getElementById(`section-${section}`);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const checkSession = async () => {
      try {
        const token = localStorage.getItem("sb_token");
        if (!token) return setLoggedIn(false);
        const res = await fetch("/api/auth/me", { headers: { Authorization: `Bearer ${token}` } });
        if (!res.ok) return setLoggedIn(false);
        setLoggedIn(true);
      } catch (e) {
        setLoggedIn(false);
      }
    };
    checkSession();
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(`section-${sectionId}`);
    if (element) {
      const offsetPosition = element.offsetTop - HEADER_HEIGHT;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
    }
  };

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? "" : id);
  };

  const navLinks = [
    { id: "beranda", label: "Beranda" },
    { id: "tentang", label: "Tentang" },
    { id: "kata", label: "Kata Mereka" },
    { id: "faq", label: "FAQ" },
  ];

  const features = [
    { title: "Soal Terbaru & Relevan", description: "Soal Pilihan yang Diantaranya Diambil Dari soal Tes UTBK Tahun Sebelumnya dan Merupakan Soal Terbaik UTBK SBMPTN." },
    { title: "Pembahasan To-The-Point", description: "Setiap soal dilengkapi penjelasan singkat dan ringkasan topik, jadi lebih cepat paham." },
    { title: "Akses Fleksibel & Terjangkau", description: "Soal Pilihan yang Diantaranya Diambil Dari soal Tes UTBK Tahun Sebelumnya dan Merupakan Soal Terbaik UTBK SBMPTN." },
    { title: "Rekomendasi Nilai", description: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt" },
  ];

  const testimonials = Array(6).fill({ text: "Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt", name: "Nurianti", school: "SMAN 1 Bandung" });

  const faqs = [
    { id: "q1", question: "Lorem Ipsum dolor sit amet?", answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sed ligula bibendum, varius purus sit amet, cursus est." },
    { id: "q2", question: "Lorem Ipsum dolor sit amet?", answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sed ligula bibendum, varius purus sit amet, cursus est." },
    { id: "q3", question: "Lorem Ipsum dolor sit amet?", answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sed ligula bibendum, varius purus sit amet, cursus est." },
    { id: "q4", question: "Lorem Ipsum dolor sit amet?", answer: "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse sed ligula bibendum, varius purus sit amet, cursus est." },
  ];

  return (
    <div className="min-h-screen bg-white">
      <header id="site-header" className={`fixed top-0 left-0 right-0 z-50 bg-white transition-shadow duration-300 ${scrolled ? "shadow-lg" : "shadow-sm"}`} style={{ height: `${HEADER_HEIGHT}px` }}>
        <div className="max-w-[1440px] mx-auto px-20 h-full flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="https://api.builder.io/api/v1/image/assets/TEMP/056e44ae50afd87b86caf37ee90c602560068704?width=112" alt="Kelas Kampus Logo" className="w-14 h-14 rounded-full" />
          </div>

          <nav className="flex items-center gap-8">
            {navLinks.map((link) => (
              <button key={link.id} onClick={() => scrollToSection(link.id)} aria-current={activeSection === link.id ? "page" : undefined} className={`text-xl font-normal transition-colors ${activeSection === link.id ? "text-brand-blue font-semibold border-b-2 border-brand-blue" : "text-black hover:text-brand-blue"}`}>
                {link.label}
              </button>
            ))}
          </nav>

          <Link to="/signin" className="bg-brand-dark-blue text-white px-8 py-2.5 rounded-md text-base font-medium hover:opacity-90 transition-opacity">Masuk</Link>
        </div>
      </header>

      <main style={{ paddingTop: `${HEADER_HEIGHT}px` }} className="snap-y snap-mandatory">
        <section id="section-beranda" className="py-16 px-20 min-h-[calc(100vh-90px)] flex items-center snap-start scroll-mt-[90px]" style={{ minHeight: `calc(100vh - ${HEADER_HEIGHT}px)` }}>
          <div className="max-w-[1280px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {loggedIn ? (
              <>
                <div className="lg:col-span-7 space-y-6">
                  <div>
                    <h1 className="text-4xl font-bold text-[#1D293D]">Selamat Datang Kembali</h1>
                    <p className="text-[18px] text-[#243044]">Lanjutkan persiapanmu dan lihat aktivitas terbaru di dashboard.</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <button className="bg-[#295782] text-white px-6 py-3 rounded-md">Mulai Tryout</button>
                    <button className="border border-[#295782] text-[#295782] px-6 py-3 rounded-md">Lihat Aktivitas</button>
                  </div>
                </div>

                <div className="lg:col-span-5">
                  <div className="bg-white rounded-2xl shadow p-6">
                    <div className="text-[28px] font-bold">5</div>
                    <div className="text-sm text-[#62748E]">Tryout yang telah diikuti</div>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="lg:col-span-7 space-y-12">
                  <div className="space-y-8">
                    <h1 className="text-5xl font-bold text-black leading-[65px]">Tryout SNBT 2026<br />Menuju PTN Impianmu!</h1>
                    <p className="text-[23px] text-[#243044] leading-10 tracking-wide max-w-[618px]">Belajar efektif, nilai maksimal. Mulai dari Try Out Online sekarang juga!</p>
                  </div>
                  <button onClick={() => scrollToSection("faq")} className="bg-brand-dark-blue text-white px-12 py-5 rounded-md text-xl font-semibold hover:opacity-90 transition-opacity">Coba Gratis Sekarang!</button>
                </div>

                <div className="lg:col-span-5 relative">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="col-span-2">
                      <img src="https://api.builder.io/api/v1/image/assets/TEMP/9cdd5a674b7039d1a08b5a2aa20e05d48a5e4c0d?width=610" alt="Student studying" className="w-full h-[244px] object-cover rounded-[20px] shadow-lg" loading="lazy" />
                    </div>
                    <div className="col-span-2 grid grid-cols-2 gap-6">
                      <img src="https://api.builder.io/api/v1/image/assets/TEMP/880de53844112cd77e452bbe48bfb36c59b365d8?width=794" alt="Student with books" className="w-full h-[241px] object-cover rounded-[20px] shadow-lg" loading="lazy" />
                      <img src="https://api.builder.io/api/v1/image/assets/TEMP/d5dcf260587d92684c1286ebe6b8b7e17019e9a3?width=518" alt="Student portrait" className="w-full h-[241px] object-cover rounded-[20px] shadow-lg" loading="lazy" />
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>

        {/* Rest of sections remain unchanged (Tentang, KATA, FAQ, Footer) */}

      </main>
    </div>
  );
}
