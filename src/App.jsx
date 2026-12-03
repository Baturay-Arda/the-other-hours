import { useState, useEffect, useRef, lazy, Suspense } from "react";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "motion/react";
import "./styles/global.css";

const WorkPage = lazy(() => import("./components/WorkPage"));

function App() {
  const [videoDebug, setVideoDebug] = useState("Video henüz başlamadı");
  const videoRef = useRef(null);
  const [activePage, setActivePage] = useState("home");
  const [hasVisitedWork, setHasVisitedWork] = useState(false);
    useEffect(() => {
      if (activePage === "work") {
        setHasVisitedWork(true);

        const workPage = document.querySelector(".work-page-content");

        if (workPage) {
          workPage.scrollTop = 0;
        }
      }

      if (activePage === "about") {
        const aboutPage = document.querySelector(".about-scroll");

        if (aboutPage) {
          aboutPage.scrollTop = 0;
        }
      }
    }, [activePage]);
  const [language, setLanguage] = useState("EN");
  const [showCV, setShowCV] = useState(false);
  const [spotifyActive, setSpotifyActive] = useState(false);
  const [selectedCertificate, setSelectedCertificate] = useState(null);

  const positions = {
    work: "0vw",
    home: "-100vw",
    about: "-200vw",
  };

  const content = {
    EN: {
      title: "THE OTHER HOURS.",
      subtitle: "DEVELOPMENT · DESIGN · SOCIAL MEDIA",
      description: "Not everything has to look ordinary.",
      about: "ABOUT ME",
      work: "MY WORK",
      introLabel: "01 / WHO I AM",
      introTitle: "BATURAY ARDA GÜLER",
      introText:
        "I'm a developer interested in the intersection of technology, design and visual storytelling. I enjoy turning ideas into meaningful digital experiences.",
      more: "MORE ABOUT ME",
      servicesLabel: "02 / WHAT I DO",
      servicesTitle: "MY CREATIVE FIELDS",
      services: [
        {
          number: "01",
          title: "WEB DEVELOPMENT",
          description: "Web Development & Coding - Website Maintenance & Bug Fixing - Content Management & Site Updates",
        },
        {
          number: "02",
          title: "WEB DESIGN",
          description: "Custom Web & UI Design - Website Redesign & Visual Optimization - Digital & QR Menu Design",
        },
        {
          number: "03",
          title: "GRAPHIC DESIGN",
          description: "Logo & Brand Identity Design - Business Card Design - Print Menu Design - Packaging & Promotional Design",
        },
        {
          number: "04",
          title: "SOCIAL MEDIA MANAGEMENT",
          description: "Content Planning & Design - Account Management - Social Media Ads / Meta Ads",
        },
      ],
      approachLabel: "03 / MY APPROACH",
      approachTitle: "NOT EVERYTHING NEEDS TO MAKE SENSE.",
      approachText:
        "Some things are better felt than figured out.",
      workTitle: "SELECTED WORKS.",
      workDescription:
        "Software projects, creative experiments and visual explorations.",

      cvLabel: "PERSONAL PROFILE",
      cvTitle: "A LITTLE MORE ABOUT ME.",
      cvDescription:
        "A closer look at my education, experience, skills and the things I've been working on.",
      profile: "PROFILE",
      education: "EDUCATION",
      experience: "EXPERIENCE",
      certificates: "CERTIFICATES",
      projects: "PROJECTS",
      skills: "SKILLS & INTERESTS",
      contact: "LET'S CONNECT.",
      skillsList: [
        "HTML", "CSS", "JavaScript", "React",
        "Python", "C#", "UI / UX Design", "Graphic Design"
      ],
      close: "BACK TO ABOUT ME",
      backHome: "BACK HOME",
    },

    TR: {
      title: "THE OTHER HOURS.",
      subtitle: "YAZILIM · TASARIM · SOSYAL MEDYA",
      description: "Her şey sıradan görünmek zorunda değil.",
      about: "HAKKIMDA",
      work: "ÇALIŞMALARIM",
      introLabel: "01 / BEN KİMİM?",
      introTitle: "BATURAY ARDA GÜLER",
      introText:
        "Teknoloji, tasarım ve görsel hikâye anlatımının kesişiminde duran bir yazılımcıyım. Fikirleri anlamlı dijital deneyimlere dönüştürmekten keyif alıyorum.",
      more: "DAHA FAZLASI",
      servicesLabel: "02 / NELER YAPIYORUM?",
      servicesTitle: "YARATICI ALANLARIM",
      services: [
        {
          number: "01",
          title: "WEB GELİŞTİRME",
          description: "Web Geliştirme ve Kodlama - Web Sitesi Bakım, Onarım ve Hata Düzeltme - İçerik Yönetimi ve Güncelleme Desteği",
        },
        {
          number: "02",
          title: "WEB TASARIMI",
          description: "Özel Web Sitesi Arayüz Tasarımı - Web Sitesi Yenileme ve Görsel İyileştirme - Dijital & QR Menü Tasarımı",
        },
        {
          number: "03",
          title: "GRAFİK TASARIM",
          description: "Logo ve Kurumsal Kimlik Tasarımı - Kartvizit Tasarımı - Menü Tasarımı - Ambalaj ve Promosyon Tasarımları",
        },
        {
          number: "04",
          title: "SOSYAL MEDYA YÖNETİMİ",
          description: "İçerik Planlama ve Görsel Tasarım - Hesap Yönetimi ve Etkileşim - Dijital Reklam Yönetimi",
        },
      ],
      approachLabel: "03 / YAKLAŞIMIM",
      approachTitle: "HER ŞEYİN MANTIKLI OLMASI GEREKMİYOR.",
      approachText:
        "Bazı şeyler çözülmekten ziyade hissedilmek için vardır.",
      workTitle: "SEÇİLİ ÇALIŞMALAR.",
      workDescription:
        "Yazılım projeleri, yaratıcı denemeler ve görsel çalışmalar.",
      cvLabel: "KİŞİSEL PROFİL",
      cvTitle: "BİRAZ DAHA YAKINDAN.",
      cvDescription:
        "Eğitimim, deneyimlerim, yetkinliklerim ve üzerinde çalıştığım projeler hakkında daha fazlası.",
      profile: "PROFİL",
      education: "EĞİTİM",
      experience: "DENEYİM",
      certificates: "SERTİFİKALAR",
      projects: "PROJELER",
      skills: "YETKİNLİKLER & İLGİ ALANLARI",
      contact: "İLETİŞİME GEÇELİM.",
      educationText: "Üniversite, bölüm ve eğitim bilgilerini buraya ekle.",
      experienceText: "İş deneyimlerini, görevlerini ve sorumluluklarını buraya ekle.",
      certificateText: "Sertifikalarını, katıldığın eğitimleri ve başarılarını buraya ekle.",
      projectText: "Kişisel, akademik ve profesyonel projelerini buraya ekle.",
      skillsList: [
        "HTML", "CSS", "JavaScript", "React",
        "Python", "C#", "UI / UX Tasarım", "Grafik Tasarım"
      ],
      close: "HAKKIMDA SAYFASINA DÖN",
      backHome: "ANA SAYFAYA DÖN",
    },
  };

  const t = content[language];

  const certificates = [
    {
      nameEN: "Postman API Fundamentals Student Expert",
      nameTR: "Postman API Temelleri Öğrenci Uzmanı",
      image: "/postman-sertifika.png",
    },
    {
      nameEN: "Bilgeİş — Object-Oriented Programming (OOP)",
      nameTR: "Bilgeİş — Nesne Yönelimli Programlama (OOP)",
      image: "/NYP-sertifika-optimized.webp",
    },
    {
      nameEN: "Bilgeİş — Python Programming 1",
      nameTR: "Bilgeİş — Python Programlama 1",
      image: "/python-sertifika-optimized.webp",
    },
    {
      nameEN: "BTK Akademi — Django",
      nameTR: "BTK Akademi — Django",
      image: "/django-sertifika-optimized.webp",
    },
  ];

  return (
    <main className="site-container">
      <div
        style={{
          position: "fixed",
          bottom: 10,
          left: 10,
          zIndex: 99999,
          padding: "10px",
          background: "#fff",
          color: "#000",
          fontSize: "12px",
          maxWidth: "90%",
          overflowWrap: "anywhere",
        }}
      >
        VIDEO DEBUG: {videoDebug}
      </div>

      <button
        onClick={() => {
          const video = videoRef.current;

          if (!video) {
            setVideoDebug("Video elementi bulunamadı");
            return;
          }

          video.muted = true;

          video.play()
            .then(() => setVideoDebug("DOKUNUŞLA PLAY BAŞARILI"))
            .catch((error) =>
              setVideoDebug("DOKUNUŞ HATASI: " + error.name + " - " + error.message)
            );
        }}
        style={{
          position: "fixed",
          bottom: 65,
          left: 10,
          zIndex: 99999,
          padding: "12px",
        }}
      >
        VİDEOYU BAŞLAT
      </button>

      {/* BACKGROUND */}
      <div className={`background background-${activePage}`}>

        {activePage === "home" && (
          <video
            ref={videoRef}
            className="home-video"
            autoPlay
            muted
            defaultMuted
            loop
            playsInline
            preload="auto"
            aria-hidden="true"
            onLoadStart={() => setVideoDebug("Video yüklenmeye başladı")}
            onLoadedMetadata={() => setVideoDebug("Metadata yüklendi")}
            onLoadedData={() => setVideoDebug("İlk kare yüklendi")}
            onCanPlay={(e) => {
              const video = e.currentTarget;

              video.muted = true;
              video.defaultMuted = true;
              video.playsInline = true;

              setVideoDebug("Oynatılabilir durumda; sessiz oynatma deneniyor");

              video.play()
                .then(() => {
                  setVideoDebug("PLAY BAŞARILI");
                })
                .catch((error) => {
                  setVideoDebug(
                    "PLAY HATASI: " + error.name + " - " + error.message
                  );
                });
            }}
            onPlaying={() => setVideoDebug("VİDEO OYNUYOR")}
            onWaiting={() => setVideoDebug("Video bekliyor")}
            onStalled={() => setVideoDebug("Video yüklemesi durdu")}
            onError={(e) => {
              const error = e.currentTarget.error;
              setVideoDebug(
                "VIDEO ERROR: " +
                (error?.code ?? "Bilinmiyor") +
                " - " +
                (error?.message ?? "Açıklama yok")
              );
            }}
          >
            <source
              src="/home-background-fixed-no-white-start.mp4"
              type="video/mp4"
            />
          </video>
        )}

        <div className="gradient gradient-one" />
        <div className="gradient gradient-two" />
        <div className="gradient gradient-three" />

      </div>

      {/* NAVBAR */}
      <header className="navbar">
        <button
          className="brand"
          onClick={() => {
            setShowCV(false);
            setActivePage("home");
          }}
        >
          THE OTHER HOURS.
        </button>

        <button
          className="language-button"
          onClick={() => setLanguage(language === "EN" ? "TR" : "EN")}
        >
          {language} ↗
        </button>
      </header>

      {/* HORIZONTAL PAGE SYSTEM */}
      <div className="viewport">
        <motion.div
          className="page-track"
          animate={{ x: positions[activePage] }}
          transition={{
            duration: 0.9,
            ease: [0.76, 0, 0.24, 1],
          }}
        >

          {/* MY WORK */}
          <section className="page work-page">
            {hasVisitedWork && (
              <Suspense fallback={null}>
                <WorkPage
                  language={language}
                  setActivePage={setActivePage}
                  isActive={activePage === "work"}
                />
              </Suspense>
            )}
          </section>

          {/* HOME */}
          <section className="page home-page">
            <div className="home-content">
              <span className="eyebrow">{t.subtitle}</span>
              <h1>{t.title}</h1>
              <p>{t.description}</p>

              <div className="home-buttons">
                <button
                  className="main-button"
                  onClick={() => {
                    setSpotifyActive(true);
                    setActivePage("about");
                  }}
                >
                  {t.about}
                  <span>↗</span>
                </button>

                <button
                  className="main-button"
                  onClick={() => setActivePage("work")}
                >
                  {t.work}
                  <span>↗</span>
                </button>
              </div>
            </div>
          </section>

          {/* ABOUT ME */}
          <section className="page about-page">
            <div className="about-scroll">

              <div className="about-hero">
                <div className="about-intro">
                  <span className="eyebrow">{t.introLabel}</span>
                  <h1>{t.introTitle}</h1>
                  <p>{t.introText}</p>

                  <button
                    className="more-button"
                    onClick={() => setShowCV(true)}
                  >
                    {t.more}
                    <span>↗</span>
                  </button>
                </div>

                <div className="about-visual">
                  <div className="visual-circle">
                    <img
                      src="/cv-optimized.webp"
                      alt="Profile"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                </div>
              </div>

              {/* SERVICES */}
              <div className="about-services">
                <div className="section-heading">
                  <span className="eyebrow">{t.servicesLabel}</span>
                  <h2>{t.servicesTitle}</h2>
                </div>

                <div className="services-list">
                  {t.services.map((service) => (
                    <div className="service-item" key={service.number}>
                      <span className="service-number">
                        {service.number}
                      </span>

                      <div className="service-info">
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                      </div>

                      <span className="service-arrow">↗</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* APPROACH */}
              <div className="about-approach">
                <span className="eyebrow">{t.approachLabel}</span>
                <h2>{t.approachTitle}</h2>
                <p>{t.approachText}</p>
              </div>

              {/* MUSIC */}
              <section className="about-music">
                <div className="section-heading">
                  <span className="eyebrow">
                    {language === "EN" ? "04 / ON REPEAT" : "04 / TEKRARDA"}
                  </span>

                  <h2>
                    {language === "EN"
                      ? "SONGS PLAYING IN THE BACKGROUND"
                      : "ARKA PLANDA ÇALAN ŞARKILAR"}
                  </h2>

                  <p>
                    {language === "EN"
                      ? "Some bangers, some memories, no particular order."
                      : "Birkaç efsane şarkı, birkaç anı, belirli bir sıralama yok."}
                  </p>
                </div>

                <div className="spotify-container">
                  {spotifyActive && (
                    <iframe
                      title="The Other Hours Spotify Playlist"
                      src="https://open.spotify.com/embed/playlist/7gs0NadIB4rbQGeHfcxQhD?utm_source=generator&theme=0"
                      width="100%"
                      height="730"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                    />
                  )}
                </div>
              </section>

              {/* BACK HOME */}
              <div className="about-back-home">
                <button
                  className="back-home-button"
                  onClick={() => {
                    setShowCV(false);
                    setSpotifyActive(false);
                    setActivePage("home");
                  }}
                >
                  ← {t.backHome}
                </button>
              </div>
            
            </div>
          </section>

        </motion.div>
      </div>
            
{/* PERSONAL CV - SLIDES DOWN */}
<AnimatePresence>
  {showCV && (
    <motion.div
      className="cv-screen"
      initial={{ y: "-100%" }}
      animate={{ y: 0 }}
      exit={{ y: "-100%" }}
      transition={{
        duration: 0.8,
        ease: [0.76, 0, 0.24, 1],
      }}
    >
      <div className="cv-scroll">

        {/* HEADER */}
        <div className="cv-header">
          <span>THE OTHER HOURS.</span>
          <span>{t.cvLabel} / 2026</span>
        </div>

        {/* PROFILE */}
        <section className="cv-hero">

          <div className="cv-hero-text">
            <span className="eyebrow">01 / {t.profile}</span>

            <h1>BATURAY<br />ARDA GÜLER.</h1>

            <p>
              {language === "EN"
                ? "A Computer Programming graduate with a passion for software development, design, and digital experiences. I love exploring new technologies and turning ideas into functional apps."
                : "Yazılım geliştirme, tasarımlarla ve dijital deneyimlerle ilgilenen bir bilgisayar programcılığı bölümü mezunuyum. Farklı teknolojileri keşfetmek ve fikirleri işlevsel uygulamalara dönüştürmekten keyif alıyorum."}
            </p>

            <a
              className="cv-download-button"
              href="/00000001-BaturayArdaGüler_CV.pdf"
              download="Baturay-Arda-Guler-CV.pdf"
            >
              {language === "EN" ? "DOWNLOAD CV" : "ÖZGEÇMİŞİ İNDİR"}
              <span>↓</span>
            </a>
          </div>

          <div className="cv-hero-visual">
            <div className="cv-photo">
              <img
                src="/cv-optimized.webp"
                alt="Profile"
                loading="eager"
                decoding="async"
              />
            </div>
          </div>

        </section>

        {/* EDUCATION */}
        <section className="cv-section">
          <div className="cv-section-heading">
            <span className="eyebrow">02 / {t.education}</span>
          </div>

          <div className="cv-entry">
            <div>
              <h3>
                {language === "EN" ? "Tekirdağ Namık Kemal University" : "Tekirdağ Namık Kemal Üniversitesi"}
              </h3>
              <p>
                {language === "EN"
                  ? "Computer Programming"
                  : "Bilgisayar Programcılığı"}
              </p>
              <p>2024 — 2026</p>
            </div>
            
          </div>
        </section>

        {/* EXPERIENCE */}
        <section className="cv-section">
          <div className="cv-section-heading">
            <span className="eyebrow">03 / {t.experience}</span>
          </div>

          <div className="cv-entry">
            <div>
              <h3>Tema Grup</h3>
              <p>
                {language === "EN"
                  ? "Computer Programming Intern"
                  : "Bilgisayar Programcılığı Stajyeri"}
              </p>
              <p>07.2026 — 08.2026</p>
            </div>
          </div>
        </section>

        {/* CERTIFICATES */}
        <section className="cv-section">
          <div className="cv-section-heading">
            <span className="eyebrow">04 / {t.certificates}</span>
          </div>

          <div className="cv-projects">
            {certificates.map((certificate, index) => (
              <button
                type="button"
                className="cv-project cv-certificate"
                key={certificate.nameEN}
                onClick={() => setSelectedCertificate(certificate)}
              >
                <span>0{index + 1}</span>
                <p>{language === "EN" ? certificate.nameEN : certificate.nameTR}</p>
                <span>↗</span>
              </button>
            ))}
          </div>

          <div className="work-carousel-footer cv-certificate-footer">
            <span>
              {language === "EN"
                ? "CLICK TO VIEW"
                : "GÖRÜNTÜLEMEK İÇİN TIKLA"}
            </span>
            <span>↗</span>
          </div>

        </section>

        {/* PROJECTS */}
        <section className="cv-section">
          <div className="cv-section-heading">
            <span className="eyebrow">05 / {t.projects}</span>
          </div>

          <div className="cv-projects">

            {[
              {
                name: "YKS Tracker",
                tech: "Python · PySide6 · PostgreSQL · SQLAlchemy · Matplotlib",
              },
              {
                name: "Movie Feed",
                tech: "Python · Django · PostgreSQL",
              },
              {
                name: "Campus Lost & Found",
                tech: "C# · WPF · T-SQL",
              },
              {
                name: "Library Management System",
                tech: "C# · Windows Forms · MS Access",
              },
              {
                name: "Income & Expense Tracker",
                tech: "Python · CustomTkinter · JSON",
              },
            ].map((project, index) => (
              <div className="cv-project" key={project.name}>
                <span>0{index + 1}</span>

                <div style={{ flex: 1 }}>
                  <h2>{project.name}</h2>
                  <p>{project.tech}</p>
                </div>

                <span>↗</span>
              </div>
            ))}

          </div>
        </section>

        {/* SKILLS */}
        <section className="cv-section">
          <div className="cv-section-heading">
            <span className="eyebrow">06 / {t.skills}</span>
          </div>
          
          {[
            {
              category: language === "EN" ? "PROGRAMMING" : "PROGRAMLAMA",
              items: ["Python", "C#", "C++", "JavaScript", "PHP"],
            },
            {
              category: language === "EN" ? "WEB DEVELOPMENT" : "WEB GELİŞTİRME",
              items: ["HTML", "CSS", "Django"],
            },
            {
              category: language === "EN" ? "DATABASES" : "VERİTABANLARI",
              items: ["PostgreSQL", "MS SQL", "T-SQL", "MS Access"],
            },
            {
              category: language === "EN" ? "DEVELOPMENT TOOLS" : "GELİŞTİRME ARAÇLARI",
              items: ["Git", "GitHub", "Postman", "Visual Studio", "Visual Studio Code"],
            },
            {
              category: language === "EN" ? "DESIGN TOOLS" : "TASARIM ARAÇLARI",
              items: ["Canva", "Adobe Photoshop", "Adobe Illustrator", "Adobe After Effects"],
            },
          ].map((group) => (
            <div className="cv-skill-group" key={group.category}>
              <h3>{group.category}</h3>
              <div className="cv-skills">
                {group.items.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}

        </section>

        {/* CONTACT */}
        <section className="cv-footer">
          <span className="eyebrow">
            07 / {language === "EN" ? "CONTACT" : "İLETİŞİM"}
          </span>

          <p>
            {language === "EN"
              ? "Let's create something meaningful."
              : "Birlikte anlamlı işler üretelim."}
          </p>

          <div className="cv-contact-links">
            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=baturayguleerr1@gmail.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              EMAIL ↗
            </a>

            <a
              href="https://github.com/Baturay-Arda"
              target="_blank"
              rel="noreferrer"
            >
              GITHUB ↗
            </a>

            <a
              href="https://www.linkedin.com/in/baturay-guler/?skipRedirect=true&contentTrackingId=HKylSUDURH6%2F%2Bu6xAKkv2g%3D%3D&viewName=premium-nav-upsell-text&upsellOrderOrigin=Tracking%3Av1%3Apremium_nav_upsell_text%3ANav%3AIn-Product"
              target="_blank"
              rel="noreferrer"
            >
              LINKEDIN ↗
            </a>

            <a
              href="https://www.instagram.com/theotherhourss/"
              target="_blank"
              rel="noreferrer"
            >
              INSTAGRAM ↗
            </a>
          </div>

          <button
            className="cv-back-button"
            onClick={() => setShowCV(false)}
          >
            ← {t.close}
          </button>
        </section>

      </div>
      {/* CERTIFICATE VIEWER */}
      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            className="certificate-viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            onClick={() => setSelectedCertificate(null)}
          >
            <motion.div
              className="certificate-viewer-content"
              role="dialog"
              aria-modal="true"
              aria-label={selectedCertificate.name}
              initial={{ opacity: 0, scale: 0.75, y: 35 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.85, y: 20 }}
              transition={{
                duration: 0.55,
                ease: [0.76, 0, 0.24, 1],
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="certificate-viewer-close"
                onClick={() => setSelectedCertificate(null)}
                aria-label="Close certificate"
              >
                ×
              </button>

              <h2>
                {language === "EN"
                  ? selectedCertificate.nameEN
                  : selectedCertificate.nameTR}
              </h2>

              <motion.img
                src={selectedCertificate.image}
                alt={language === "EN"
                  ? selectedCertificate.nameEN
                  : selectedCertificate.nameTR}
                loading="lazy"
                decoding="async"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.15 }}
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  )}
</AnimatePresence>


      {/* FOOTER */}
      <footer className="footer">
        <span>© THE OTHER HOURS 2026</span>
        <span>DEVELOPED WITH CREATIVITY.</span>
      </footer>

    </main> 
  );
}

export default App;
