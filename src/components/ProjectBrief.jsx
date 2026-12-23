
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import "../styles/project-brief.css";

const instagramURL = "https://www.instagram.com/direct/t/18113400580819942/";

const option = (en, tr, swatch = null) => ({ en, tr, swatch });

const question = (id, en, tr, options = [], type = "single", placeholderEN = "", placeholderTR = "") => ({
  id,
  en,
  tr,
  options,
  type,
  placeholderEN,
  placeholderTR,
});

function ArrowIcon({ direction = "up-right", className = "" }) {
  const paths = {
    "up-right": "M7 17L17 7M7 7H17V17",
    left: "M19 12H5M12 19L5 12L12 5",
    down: "M12 5V19M5 12L12 19L19 12",
    right: "M5 12H19M12 5L19 12L12 19",
  };

  return (
    <svg
      className={`arrow-icon ${className}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d={paths[direction]} />
    </svg>
  );
}

const services = {
  webDesign: {
    en: "WEB DESIGN",
    tr: "WEB TASARIMI",
    questions: [
      question("websiteType", "What type of website design do you need?", "Ne tür bir web sitesi tasarımına ihtiyacınız var?", [
        option("Personal Portfolio", "Kişisel Portfolyo"),
        option("Business Website", "Kurumsal Web Sitesi"),
        option("E-commerce Website", "E-ticaret Sitesi"),
        option("Restaurant / Cafe Website", "Restoran / Kafe Web Sitesi"),
        option("Landing Page", "Açılış Sayfası"),
        option("Blog / Magazine", "Blog / Dergi"),
        option("Other", "Diğer"),
      ]),
      question("websitePurpose", "What is the main purpose of your website?", "Web sitenizin temel amacı nedir?", [
        option("Presenting a business or service", "Bir işletme veya hizmet tanıtmak"),
        option("Showcasing personal work", "Kişisel çalışmaları sergilemek"),
        option("Selling products", "Ürün satışı yapmak"),
        option("Promoting a specific product or campaign", "Belirli bir ürün veya kampanyayı tanıtmak"),
        option("Sharing information or content", "Bilgi veya içerik paylaşmak"),
        option("Other", "Diğer"),
      ], "multi"),
      question("visualDirection", "What kind of visual direction do you prefer?", "Nasıl bir görsel tarz tercih edersiniz?", [
        option("Minimal & Clean", "Minimal ve Sade"),
        option("Bold & Experimental", "Cesur ve Deneysel"),
        option("Dark & Modern", "Karanlık ve Modern"),
        option("Elegant & Luxury", "Zarif ve Lüks"),
        option("Colorful & Playful", "Renkli ve Eğlenceli"),
        option("Retro & Vintage", "Retro ve Vintage"),
        option("Other", "Diğer"),
      ]),
      question("colorPalette", "Which color palettes do you prefer?", "Hangi renk paletlerini tercih edersiniz?", [
        option("Monochromatic", "Monokromatik", ["#240046", "#7B2CBF", "#E0AAFF"]),
        option("Warm Tones", "Sıcak Tonlar", ["#7D3025", "#C56B43", "#E6B77C"]),
        option("Cool Tones", "Soğuk Tonlar", ["#173B57", "#53839B", "#B8D2D9"]),
        option("Earthy & Natural", "Toprak ve Doğal Tonlar", ["#4B5140", "#9B9875", "#3d1e01"]),
        option("Pastel", "Pastel", ["#E9BFC4", "#C7D9D0", "#D8C9E7"]),
        option("Bold & Vibrant", "Canlı ve Cesur", ["#ED4433", "#F2B705", "#104089"]),
        option("Black & White", "Siyah ve Beyaz", ["#050505", "#777777", "#FFFFFF"]),
        option("Dark Theme", "Karanlık Tema", ["#000000", "#630303", "#010b47"]),
        option("Other", "Diğer"),
      ], "single"),
      question("typography", "Which typography styles do you prefer?", "Hangi tipografi stillerini tercih edersiniz?", [
        option("Bold & Heavy", "Kalın ve Güçlü"),
        option("Simple & Clean", "Sade ve Temiz"),
        option("Elegant & Classic", "Zarif ve Klasik"),
        option("Decorative & Fancy", "Dekoratif ve Gösterişli"),
        option("Modern & Geometric", "Modern ve Geometrik"),
      ], "multi"),
      question("layout", "What kind of layout do you prefer?", "Nasıl bir sayfa düzeni tercih edersiniz?", [
        option("Minimal & Spacious", "Minimal ve Ferah"),
        option("Balanced & Organized", "Dengeli ve Düzenli"),
        option("Asymmetrical & Creative", "Asimetrik ve Yaratıcı"),
        option("Image-Focused", "Görsel Odaklı"),
        option("Text-Focused", "Metin Odaklı"),
        option("Full-Screen & Immersive", "Tam Ekran ve Sürükleyici"),
        option("Other", "Diğer"),
      ]),
      question("visualElements", "What visual elements would you like to include?", "Hangi görsel öğelere yer verilmesini istersiniz?", [
        option("Large Photography", "Büyük Fotoğraflar"),
        option("Illustrations & Graphics", "İllüstrasyon ve Grafikler"),
        option("3D Elements", "3D Öğeler"),
        option("Animations & Motion Effects", "Animasyon ve Hareket Efektleri"),
        option("Video Backgrounds", "Video Arka Planları"),
        option("Interactive Elements", "Etkileşimli Öğeler"),
        option("Other", "Diğer"),
      ], "multi"),
      question("references", "Do you have any reference websites or visual inspirations?", "Referans web siteleriniz veya görsel ilham kaynaklarınız var mı?", [
        option("Website Links", "Web Sitesi Bağlantıları"),
        option("Pinterest References", "Pinterest Referansları"),
        option("Screenshots / Images", "Ekran Görüntüleri / Görseller"),
        option("No References Yet", "Henüz Referansım Yok"),
      ]),
      question("brandIdentity", "Do you already have a logo or brand identity?", "Halihazırda bir logonuz veya marka kimliğiniz var mı?", [
        option("Yes, I have a complete brand identity.", "Evet, eksiksiz bir marka kimliğim var."),
        option("I only have a logo.", "Yalnızca logom var."),
        option("I have some existing visual elements.", "Bazı mevcut görsel öğelerim var."),
        option("No, I need a visual identity as well.", "Hayır, görsel kimliğe de ihtiyacım var."),
      ]),
      question("projectDetails", "Tell us about your project.", "Projenizden biraz bahsedin.", [], "textarea",
        "Describe the atmosphere, visual style, details or ideas you would like us to know...",
        "Hayal ettiğiniz atmosferi, görsel tarzı, detayları veya bizim bilmemizi istediğiniz fikirleri anlatın..."),
    ],
  },

  graphicDesign: {
    en: "GRAPHIC DESIGN",
    tr: "GRAFİK TASARIM",
    questions: [
      question("graphicServices", "What kind of graphic design services do you need?", "Hangi grafik tasarım hizmetlerine ihtiyacınız var?", [
        option("Logo Design", "Logo Tasarımı"),
        option("Brand Identity Design", "Kurumsal Kimlik Tasarımı"),
        option("Business Card Design", "Kartvizit Tasarımı"),
        option("Menu Design", "Menü Tasarımı"),
        option("QR Menu Design", "QR Menü Tasarımı"),
        option("Packaging & Takeaway Design", "Ambalaj ve Paket Servis Tasarımı"),
        option("Loyalty Card Design", "Sadakat Kartı Tasarımı"),
        option("Coaster Design", "Bardak Altlığı Tasarımı"),
      ], "multi"),
      question("businessType", "What is your business or project about?", "İşletmeniz veya projeniz hangi alanda?", [
        option("Restaurant / Cafe", "Restoran / Kafe"),
        option("Bar / Pub", "Bar / Pub"),
        option("Retail / Shop", "Perakende / Mağaza"),
        option("Personal Brand", "Kişisel Marka"),
        option("Creative Business", "Yaratıcı İşletme"),
        option("Corporate Business", "Kurumsal İşletme"),
        option("Other", "Diğer"),
      ]),
      question("visualDirection", "What kind of visual direction do you prefer?", "Nasıl bir görsel tarz tercih edersiniz?", [
        option("Minimal & Clean", "Minimal ve Sade"),
        option("Bold & Experimental", "Cesur ve Deneysel"),
        option("Dark & Modern", "Karanlık ve Modern"),
        option("Elegant & Luxury", "Zarif ve Lüks"),
        option("Colorful & Playful", "Renkli ve Eğlenceli"),
        option("Retro & Vintage", "Retro ve Vintage"),
        option("Other", "Diğer"),
      ]),
      question("colorPalette", "Which color palettes do you prefer?", "Hangi renk paletlerini tercih edersiniz?", [
        option("Monochromatic", "Monokromatik", ["#240046", "#7B2CBF", "#E0AAFF"]),
        option("Warm Tones", "Sıcak Tonlar", ["#7D3025", "#C56B43", "#E6B77C"]),
        option("Cool Tones", "Soğuk Tonlar", ["#173B57", "#53839B", "#B8D2D9"]),
        option("Earthy & Natural", "Toprak ve Doğal Tonlar", ["#4B5140", "#9B9875", "#D7C9A9"]),
        option("Pastel", "Pastel", ["#E9BFC4", "#C7D9D0", "#D8C9E7"]),
        option("Bold & Vibrant", "Canlı ve Cesur", ["#ED4433", "#F2B705", "#104089"]),
        option("Black & White", "Siyah ve Beyaz", ["#050505", "#777777", "#FFFFFF"]),
        option("Dark Theme", "Karanlık Tema", ["#000000", "#630303", "#010b47"]),
        option("Other", "Diğer"),
      ], "single"),
      question("typography", "Which typography styles do you prefer?", "Hangi tipografi stillerini tercih edersiniz?", [
        option("Bold & Heavy", "Kalın ve Güçlü"),
        option("Simple & Clean", "Sade ve Temiz"),
        option("Elegant & Classic", "Zarif ve Klasik"),
        option("Decorative & Fancy", "Dekoratif ve Gösterişli"),
        option("Modern & Geometric", "Modern ve Geometrik"),
      ], "multi"),
      question("graphicElements", "What kind of graphic elements do you prefer?", "Ne tür grafik öğelerini tercih edersiniz?", [
        option("Minimal Illustrations", "Minimal İllüstrasyonlar"),
        option("Hand-Drawn Elements", "El Çizimi Öğeler"),
        option("Geometric Shapes", "Geometrik Şekiller"),
        option("Abstract Graphics", "Soyut Grafikler"),
        option("Vintage Textures & Patterns", "Vintage Dokular ve Desenler"),
        option("Photography-Based Designs", "Fotoğraf Temelli Tasarımlar"),
        option("Other", "Diğer"),
      ], "multi"),
      question("references", "Do you have any visual references or inspirations?", "Görsel referanslarınız veya ilham kaynaklarınız var mı?", [
        option("Pinterest References", "Pinterest Referansları"),
        option("Existing Brand Examples", "Mevcut Marka Örnekleri"),
        option("Images / Screenshots", "Görseller / Ekran Görüntüleri"),
        option("No References Yet", "Henüz Referansım Yok"),
      ]),
      question("brandIdentity", "Do you already have a logo or existing brand identity?", "Halihazırda bir logonuz veya marka kimliğiniz var mı?", [
        option("Yes, I have a complete brand identity.", "Evet, eksiksiz bir marka kimliğim var."),
        option("I only have a logo.", "Yalnızca logom var."),
        option("I have some existing visual elements.", "Bazı mevcut görsel öğelerim var."),
        option("No, I need everything from scratch.", "Hayır, her şeye sıfırdan ihtiyacım var."),
      ]),
      question("consistentStyle", "Do you want all selected designs to follow the same visual direction?", "Seçtiğiniz tüm tasarımların aynı görsel dili takip etmesini ister misiniz?", [
        option("Yes, I want everything to look consistent.", "Evet, tüm tasarımların birbiriyle tutarlı olmasını isterim."),
        option("No, I'd prefer different styles for individual designs.", "Hayır, tasarımların kendi içinde farklı tarzlara sahip olmasını tercih ederim."),
        option("I haven't decided yet.", "Henüz karar vermedim."),
      ]),
      question("projectDetails", "Tell us about your idea.", "Fikrinizden biraz bahsedin.", [], "textarea",
        "Tell us about your business, the atmosphere you want to create and any details or preferences...",
        "İşletmenizi, yaratmak istediğiniz atmosferi, detayları ve tasarımlara dair tercihlerinizi anlatın..."),
    ],
  },

  webDevelopment: {
    en: "WEB DEVELOPMENT",
    tr: "WEB GELİŞTİRME",
    questions: [
      question("websiteType", "What kind of website do you need?", "Ne tür bir web sitesine ihtiyacınız var?", [
        option("Personal Portfolio", "Kişisel Portfolyo"),
        option("Business Website", "Kurumsal Web Sitesi"),
        option("E-commerce Website", "E-ticaret Sitesi"),
        option("Restaurant / Cafe Website", "Restoran / Kafe Web Sitesi"),
        option("Landing Page", "Açılış Sayfası"),
        option("Blog / Magazine", "Blog / Dergi"),
        option("Web Application", "Web Uygulaması"),
        option("Other", "Diğer"),
      ]),
      question("websitePurpose", "What is the main purpose of your website?", "Web sitenizin temel amacı nedir?", [
        option("Present my business or services", "İşletmemi veya hizmetlerimi tanıtmak"),
        option("Sell products online", "İnternet üzerinden ürün satmak"),
        option("Showcase my work or portfolio", "Çalışmalarımı veya portfolyomu sergilemek"),
        option("Provide information", "Bilgi sunmak"),
        option("Build an online platform", "Çevrimiçi bir platform oluşturmak"),
        option("Other", "Diğer"),
      ], "multi"),
      question("features", "What features would you like your website to include?", "Web sitenizde hangi özelliklerin bulunmasını istersiniz?", [
        option("User Registration & Login", "Kullanıcı Kaydı ve Girişi"),
        option("Online Payment", "Online Ödeme"),
        option("Product / Service Management", "Ürün / Hizmet Yönetimi"),
        option("Booking & Reservation System", "Randevu ve Rezervasyon Sistemi"),
        option("Contact Forms", "İletişim Formları"),
        option("Search & Filtering", "Arama ve Filtreleme"),
        option("Database Integration", "Veri Tabanı Entegrasyonu"),
        option("Other", "Diğer"),
      ], "multi"),
      question("adminPanel", "Do you need an admin panel to manage your website?", "Web sitenizi yönetmek için bir yönetici paneline ihtiyacınız var mı?", [
        option("Yes, a full admin dashboard.", "Evet, kapsamlı bir yönetici paneli."),
        option("Yes, but only for basic content management.", "Evet, ancak yalnızca temel içerik yönetimi için."),
        option("No, I don't need one.", "Hayır, ihtiyacım yok."),
        option("I'm not sure yet.", "Henüz emin değilim."),
      ]),
      question("existingDesign", "Do you already have a website design?", "Hazır bir web sitesi tasarımınız var mı?", [
        option("Yes, I have a complete design.", "Evet, tamamlanmış bir tasarımım var."),
        option("I have some visual references.", "Bazı görsel referanslarım var."),
        option("No, I need a design as well.", "Hayır, tasarıma da ihtiyacım var."),
      ]),
      question("domainHosting", "Do you have an existing domain name and hosting?", "Mevcut bir alan adınız ve hosting hizmetiniz var mı?", [
        option("Yes, both.", "Evet, ikisi de var."),
        option("I only have a domain name.", "Yalnızca alan adım var."),
        option("I only have hosting.", "Yalnızca hosting hizmetim var."),
        option("No, I need help with both.", "Hayır, ikisi için de desteğe ihtiyacım var."),
        option("I'm not sure.", "Emin değilim."),
      ]),
      question("devices", "Which devices should your website support?", "Web siteniz hangi cihazlarla uyumlu olmalı?", [
        option("Desktop", "Masaüstü"),
        option("Tablet", "Tablet"),
        option("Mobile", "Mobil"),
        option("Mobile-first Design", "Mobil Öncelikli Tasarım"),
        option("Other", "Diğer"),
      ], "multi"),
      question("references", "Do you have any websites you like or would like us to take inspiration from?", "Beğendiğiniz veya ilham almamızı istediğiniz web siteleri var mı?", [], "textarea",
        "Share website links and tell us which features, functionality or layouts you like. These will be used as inspiration for your project...",
        "Web sitesi bağlantılarını paylaşın. Beğendiğiniz özellikleri, işlevleri veya sayfa düzenlerini belirtin. Bunlar projeniz için ilham kaynağı olarak kullanılacaktır..."),
      question("projectDetails", "Tell us about your project.", "Projenizden biraz bahsedin.", [], "textarea",
        "Describe your idea, required functionality and anything else we should know...",
        "Fikrinizi, ihtiyaç duyduğunuz işlevleri ve bilmemiz gereken diğer detayları anlatın..."),
    ],
  },

  socialMedia: {
    en: "SOCIAL MEDIA MANAGEMENT",
    tr: "SOSYAL MEDYA YÖNETİMİ",
    questions: [
      question("platforms", "Which social media platform do you need help with?", "Hangi sosyal medya platformu için desteğe ihtiyacınız var?", [
        option("Instagram", "Instagram"),
        option("TikTok", "TikTok"),
        option("Facebook", "Facebook"),
        option("Other", "Diğer"),
      ], "multi"),
      question("socialServices", "What kind of social media service are you looking for?", "Ne tür bir sosyal medya hizmeti arıyorsunuz?", [
        option("Post Design", "Gönderi Tasarımı"),
        option("Story Design", "Hikâye Tasarımı"),
        option("Reels Design", "Reels Tasarımı"),
        option("Social Media Content Package", "Sosyal Medya İçerik Paketi"),
        option("Follower Growth", "Takipçi Artışı"),
      ], "multi"),
      question("socialGoal", "What is your main goal?", "Temel hedefiniz nedir?", [
        option("Increase Followers", "Takipçi Sayısını Artırmak"),
        option("Improve Brand Awareness", "Marka Bilinirliğini Artırmak"),
        option("Increase Engagement", "Etkileşimi Artırmak"),
        option("Create a More Professional Brand Image", "Daha Profesyonel Bir Marka İmajı Oluşturmak"),
        option("Reach New Customers", "Yeni Müşterilere Ulaşmak"),
      ], "multi"),
      question("visualStyle", "What type of visual style do you prefer?", "Nasıl bir görsel tarz tercih edersiniz?", [
        option("Minimal & Clean", "Minimal ve Sade"),
        option("Modern & Professional", "Modern ve Profesyonel"),
        option("Bold & Experimental", "Cesur ve Deneysel"),
        option("Colorful & Creative", "Renkli ve Yaratıcı"),
        option("Elegant & Luxury", "Zarif ve Lüks"),
        option("Street Style", "Sokak Tarzı"),
        option("Other", "Diğer"),
      ]),
      question("frequency", "How frequently would you like content to be created?", "Ne sıklıkla içerik üretilmesini istersiniz?", [
        option("1–3 Posts per Week", "Haftada 1–3 Gönderi"),
        option("4–5 Posts per Week", "Haftada 4–5 Gönderi"),
        option("Monthly Content Package", "Aylık İçerik Paketi"),
        option("Not Sure Yet", "Henüz Emin Değilim"),
      ]),
      question("brandIdentity", "Do you have an existing visual identity?", "Mevcut bir görsel kimliğiniz var mı?", [
        option("Yes, I have an established brand identity.", "Evet, oturmuş bir marka kimliğim var."),
        option("I have a logo but no complete visual identity.", "Logom var ancak eksiksiz bir marka kimliğim yok."),
        option("No, I need help creating one.", "Hayır, oluşturmam için desteğe ihtiyacım var."),
        option("I'm not sure.", "Emin değilim."),
      ]),
      question("references", "Are there any brands or social media accounts whose visual style you admire?", "Görsel tarzını beğendiğiniz markalar veya sosyal medya hesapları var mı?", [], "textarea",
        "Share any accounts, posts or visual references that reflect the atmosphere you want for your brand. These will be used as inspiration, not copied designs.",
        "Markanız için istediğiniz atmosferi yansıtan hesapları, gönderileri veya görsel referansları paylaşın. Bunlar kopyalanmak için değil, ilham kaynağı olarak kullanılacaktır."),
      question("projectDetails", "Tell us about your brand and content expectations.", "Markanızdan ve içerik beklentilerinizden bahsedin.", [], "textarea",
        "Tell us about your business, target audience and the visual atmosphere you want to create...",
        "İşletmenizi, hedef kitlenizi ve yaratmak istediğiniz görsel atmosferi anlatın..."),
    ],
  },
};

const serviceKeys = ["webDesign", "graphicDesign", "webDevelopment", "socialMedia"];

function ProjectBrief({ isOpen, onClose, language, setLanguage }) {
  const isEN = language === "EN";

  const [stage, setStage] = useState("services");
  const [selectedService, setSelectedService] = useState(null);
  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState({});
  const [savedBriefs, setSavedBriefs] = useState([]);
  const [validationError, setValidationError] = useState("");

  const currentService = selectedService ? services[selectedService] : null;
  const questions = currentService?.questions ?? [];
  const currentQuestion = questions[questionIndex];

  const copy = {
    eyebrow: isEN ? "LET'S MAKE SOMETHING GOOD." : "GÜZEL BİR ŞEYLER ÜRETELİM.",
    title: isEN ? "START A PROJECT." : "BİR PROJE BAŞLATALIM.",
    choose: isEN ? "Which service are you looking for?" : "Hangi hizmete ihtiyacınız var?",
    chooseText: isEN
      ? "Choose a field to start building your project brief."
      : "Proje özetinizi oluşturmaya başlamak için bir hizmet alanı seçin.",
    multi: isEN ? "YOU CAN SELECT MORE THAN ONE" : "BİRDEN FAZLA SEÇENEK İŞARETLEYEBİLİRSİNİZ",
    single: isEN ? "SELECT ONE OPTION" : "TEK BİR SEÇENEK İŞARETLEYİN",
    back: isEN ? "BACK" : "GERİ",
    next: isEN ? "NEXT" : "DEVAM ET",
    review: isEN ? "REVIEW MY PROJECT BRIEF" : "PROJE ÖZETİMİ İNCELE",
    summary: isEN ? "PROJECT BRIEF SUMMARY" : "PROJE ÖZETİ",
    summaryText: isEN
      ? "Here's an overview of the details you've shared."
      : "Paylaştığınız proje detaylarının genel görünümü.",
    send: isEN ? "COPY BRIEF & OPEN INSTAGRAM" : "ÖZETİ KOPYALA VE INSTAGRAM'I AÇ",
    another: isEN ? "START ANOTHER PROJECT" : "YENİ BİR PROJE BAŞLAT",
    close: isEN ? "CLOSE" : "KAPAT",
    saved: isEN ? "PREVIOUS BRIEFS" : "ÖNCEKİ PROJE ÖZETLERİ",
    noAnswer: isEN ? "Not specified" : "Belirtilmedi",
    copied: isEN ? "Your brief has been copied." : "Proje özetiniz kopyalandı.",
    required: isEN
    ? "Please select at least one option to continue."
    : "Devam etmek için en az bir seçenek işaretleyin.",

    otherRequired: isEN
    ? "Please explain your selection before continuing."
    : "Devam etmeden önce Diğer seçeneğini açıklayın.",
    };

  const setAnswer = (id, value) => {
    setAnswers((previous) => ({ ...previous, [id]: value }));
  };

   const toggleOption = (id, optionItem, multi) => {
    setValidationError("");

    const value = optionItem.en;
    const isOtherOption = /^Other\.?$/i.test(value);
    const existing = answers[id];

    if (multi) {
        const list = Array.isArray(existing) ? existing : [];

        let updated;

        if (list.includes(value)) {
        updated = list.filter((item) => item !== value);
        } else if (isOtherOption) {
        updated = [value];
        } else {
        updated = [
            ...list.filter((item) => !/^Other\.?$/i.test(item)),
            value,
        ];
        }

        const previousHadOther = list.some((item) =>
        /^Other\.?$/i.test(item)
        );

        setAnswers((previous) => ({
        ...previous,
        [id]: updated,
        ...(isOtherOption || (previousHadOther && !updated.includes("Other"))
            ? { [`${id}Other`]: "" }
            : {}),
        }));
    } else {
        setAnswers((previous) => ({
        ...previous,
        [id]: value,
        ...(isOtherOption || existing !== value
            ? { [`${id}Other`]: "" }
            : {}),
        ...(id === "domainHosting" && existing !== value
            ? { domainHostingDetails: "" }
            : {}),
        }));
    }
  };

  const startService = (key) => {
    setSelectedService(key);
    setAnswers({});
    setQuestionIndex(0);
    setStage("questions");
  };

  const handleNext = () => {
    setValidationError("");

    // Yazı alanları boş bırakılabilir.
    if (currentQuestion.type === "textarea") {
        if (questionIndex < questions.length - 1) {
        setQuestionIndex((index) => index + 1);
        } else {
        setStage("finish");
        }
        return;
    }

        // Individual design styles explanation is required.
    if (
      currentQuestion.id === "consistentStyle" &&
      isIndividualStyleSelected &&
      !answers.consistentStyleDetails?.trim()
    ) {
      setValidationError(
        isEN
          ? "Please describe the visual style for each design."
          : "Lütfen her tasarım için istediğiniz görsel tarzı açıklayın."
      );
      return;
    }

        // Domain / hosting details are required for specific selections.
    if (currentQuestion.id === "domainHosting") {
        const selectedAnswer = answers.domainHosting;
        const hasBoth = selectedAnswer === "Yes, both.";
        const hasDomainOnly = selectedAnswer === "I only have a domain name.";
        const hasHostingOnly = selectedAnswer === "I only have hosting.";

      if (
        (hasBoth || hasDomainOnly || hasHostingOnly) &&
        !answers.domainHostingDetails?.trim()
      ) {
        setValidationError(
          isEN
            ? hasBoth
              ? "Please share your existing website URL."
              : "Please enter your domain name."
            : hasBoth
              ? "Lütfen mevcut web sitenizin bağlantısını paylaşın."
              : "Lütfen alan adınızı girin."
        );
        return;
      }
    }

    const answer = answers[currentQuestion.id];

    // En az bir seçenek işaretlenmiş mi?
    const hasAnswer = Array.isArray(answer)
        ? answer.length > 0
        : Boolean(answer);

    if (!hasAnswer) {
        setValidationError(copy.required);
        return;
    }

    
    // Diğer seçeneği işaretlendiyse açıklama zorunlu.
    const otherOption = currentQuestion.options.find(
      (item) => /^Other\.?$/i.test(item.en)
    );

    const otherValue = otherOption ? otherOption.en : null;

    const otherIsSelected = otherValue
    ? Array.isArray(answer)
        ? answer.includes(otherValue)
        : answer === otherValue
    : false;

    if (otherIsSelected) {
    const otherDetails = answers[`${currentQuestion.id}Other`];

    if (!otherDetails?.trim()) {
        setValidationError(copy.otherRequired);
        return;
    }
    }

    if (questionIndex < questions.length - 1) {
        setQuestionIndex((index) => index + 1);
    } else {
        setStage("finish");
    }
    };

  const goBack = () => {
    setValidationError("");
    if (stage === "review") {
      setStage("finish");
      return;
    }

    if (stage === "finish") {
      setStage("questions");
      return;
    }

    if (questionIndex > 0) {
      setQuestionIndex((index) => index - 1);
      return;
    }

    setStage("services");
    setSelectedService(null);
    setAnswers({});
  };

  const createBriefText = () => {
    const lines = [
        "THE OTHER HOURS. — PROJECT BRIEF",
        `${isEN ? "SERVICE" : "HİZMET"}: ${isEN ? currentService?.en : currentService?.tr}`,
        "",
    ];

    questions.forEach((item, index) => {
        const answer = answers[item.id];

        const translateAnswer = (value) => {
        const matchedOption = item.options.find(
            (option) => option.en === value
        );

        return matchedOption
            ? getOptionLabel(matchedOption)
            : value;
        };

        let answerText = copy.noAnswer;

        if (Array.isArray(answer) && answer.length) {
        answerText = answer.map(translateAnswer).join(", ");
        } else if (typeof answer === "string" && answer.trim()) {
        answerText = translateAnswer(answer.trim());
        }

        lines.push(
        `${String(index + 1).padStart(2, "0")}. ${isEN ? item.en : item.tr}`
        );
        lines.push(answerText);

        const otherDetails = answers[`${item.id}Other`];

        if (otherDetails?.trim()) {
        lines.push(
            `${isEN ? "Additional details" : "Ek detaylar"}: ${otherDetails.trim()}`
        );
        }

        if (item.id === "domainHosting" && answers.domainHostingDetails?.trim()) {
        lines.push(
            `${isEN ? "Domain / Hosting Details" : "Alan Adı / Hosting Detayları"}: ${answers.domainHostingDetails.trim()}`
        );
        }

        if (item.id === "consistentStyle" && answers.consistentStyleDetails?.trim()) {
        lines.push(
            `${isEN ? "Individual design styles" : "Tasarım bazında tarzlar"}: ${answers.consistentStyleDetails.trim()}`
        );
        }

        lines.push("");
    });

    return lines.join("\n");
    };

  const sendBrief = async () => {
    const brief = {
      service: selectedService,
      answers: { ...answers },
      createdAt: new Date().toISOString(),
    };

    setSavedBriefs((previous) => [brief, ...previous]);

    // Open Instagram directly from the click event.
    window.open(instagramURL, "_blank", "noopener,noreferrer");

    try {
      await navigator.clipboard.writeText(createBriefText());
      window.alert(copy.copied);
    } catch {
      window.alert(
        isEN
          ? "Clipboard access was unavailable. You can still review your answers here."
          : "Panoya erişilemedi. Cevaplarınızı bu ekrandan inceleyebilirsiniz."
      );
    }
  };

  const startAnother = () => {
    setSelectedService(null);
    setAnswers({});
    setQuestionIndex(0);
    setStage("services");
  };

  const getOptionLabel = (item) => (isEN ? item.en : item.tr);

  const getAnswerLabel = (item) => {
    const answer = answers[item.id];

    const translateAnswer = (value) => {
        const matchedOption = item.options.find(
        (option) => option.en === value
        );

        return matchedOption
        ? getOptionLabel(matchedOption)
        : value;
    };

    let result = Array.isArray(answer)
        ? answer.length
        ? answer.map(translateAnswer).join(", ")
        : copy.noAnswer
        : answer?.trim()
        ? translateAnswer(answer)
        : copy.noAnswer;

    const otherDetails = answers[`${item.id}Other`];

    if (otherDetails?.trim()) {
        result += `\n\n${isEN ? "Additional details: " : "Ek detaylar: "}${otherDetails.trim()}`;
    }

    if (item.id === "domainHosting" && answers.domainHostingDetails?.trim()) {
        result += `\n\n${isEN ? "Domain / Hosting Details: " : "Alan Adı / Hosting Detayları: "}${answers.domainHostingDetails.trim()}`;
    }

    if (item.id === "consistentStyle" && answers.consistentStyleDetails?.trim()) {
        result += `\n\n${isEN ? "Individual design styles: " : "Tasarım bazında tarzlar: "}${answers.consistentStyleDetails.trim()}`;
    }

    return result;
    };


  // Show an extra field whenever "Other" is selected.
  const otherOption = currentQuestion?.options?.find(
    (item) => /^Other\.?$/i.test(item.en)
  );

  const otherValue = otherOption
    ? otherOption.en
    : null;

  const currentAnswer = currentQuestion
    ? answers[currentQuestion.id]
    : null;

      const domainHostingAnswer = currentQuestion?.id === "domainHosting"
    ? currentAnswer
    : null;

  const hasBothHosting = domainHostingAnswer === "Yes, both.";

  const hasDomainOnly = domainHostingAnswer === "I only have a domain name.";

  const hasHostingOnly = domainHostingAnswer === "I only have hosting.";

  const domainHostingLabel = hasBothHosting
    ? (isEN ? "Domain Name / Hosting URL" : "Alan Adı / Hosting URL")
    : hasDomainOnly
        ? (isEN ? "Domain Name / URL" : "Alan Adı / URL")
        : (isEN ? "Hosting URL" : "Hosting URL");

  const isOtherSelected = otherValue
    ? Array.isArray(currentAnswer)
      ? currentAnswer.includes(otherValue)
      : currentAnswer === otherValue
    : false;

  // Special explanation field for different graphic design styles.
  const individualStyleOption = currentQuestion?.id === "consistentStyle"
    ? currentQuestion.options.find(
        (item) => item.en.startsWith("No, I'd prefer different styles")
      )
    : null;

  const isIndividualStyleSelected = individualStyleOption
    ? currentAnswer === individualStyleOption.en
    : false;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="project-brief-overlay"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "100%" }}
          transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
          role="dialog"
          aria-modal="true"
          aria-label={copy.title}
        >
          <div className="project-brief-backdrop" />

          {/* SAME POSITION AS THE MAIN SITE NAVBAR */}
          <header className="navbar project-brief-navbar">
            <button
              className="brand notranslate"
              translate="no"
              onClick={onClose}
              type="button"
            >
              THE OTHER HOURS.
            </button>

            <button
              className="language-button"
              onClick={() => setLanguage(isEN ? "TR" : "EN")}
              type="button"
            >
              {language} <ArrowIcon />
            </button>
          </header>

          <div className="project-brief-scroll">
            <div className="project-brief-inner">
              <AnimatePresence mode="wait">
                {stage === "services" && (
                  <motion.section
                    className="project-brief-stage"
                    key="services"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.35 }}
                  >
                    <span className="project-brief-eyebrow">{copy.eyebrow}</span>
                    <h1>{copy.title}</h1>
                    <p className="project-brief-intro">{copy.choose}</p>
                    <p className="project-brief-description">{copy.chooseText}</p>

                    <div className="project-brief-service-list">
                      {serviceKeys.map((key, index) => (
                        <button
                          className="project-brief-service"
                          key={key}
                          onClick={() => startService(key)}
                          type="button"
                        >
                          <span className="project-brief-service-number">
                            0{index + 1}
                          </span>
                          <span>{isEN ? services[key].en : services[key].tr}</span>
                          <span className="project-brief-service-arrow"><ArrowIcon /></span>
                        </button>
                      ))}
                    </div>

                    {savedBriefs.length > 0 && (
                      <div className="project-brief-saved">
                        <span className="project-brief-eyebrow">{copy.saved}</span>
                        {savedBriefs.map((brief, index) => (
                          <div className="project-brief-saved-item" key={`${brief.createdAt}-${index}`}>
                            <span>0{savedBriefs.length - index}</span>
                            <strong>
                              {isEN ? services[brief.service].en : services[brief.service].tr}
                            </strong>
                            <span>✓</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </motion.section>
                )}

                {stage === "questions" && currentQuestion && (
                  <motion.section
                    className="project-brief-stage"
                    key={`${selectedService}-${questionIndex}`}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.35 }}
                  >
                    <div className="project-brief-question-top">
                      <span className="project-brief-eyebrow">
                        {isEN ? currentService.en : currentService.tr} — PROJECT BRIEF
                      </span>
                      <span className="project-brief-progress-count">
                        {String(questionIndex + 1).padStart(2, "0")} / {String(questions.length).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="project-brief-progress">
                      <motion.div
                        initial={false}
                        animate={{ width: `${((questionIndex + 1) / questions.length) * 100}%` }}
                        transition={{ duration: 0.35 }}
                      />
                    </div>

                    <span className="project-brief-question-number">
                      QUESTION {String(questionIndex + 1).padStart(2, "0")}
                    </span>

                    <h2>{isEN ? currentQuestion.en : currentQuestion.tr}</h2>

                    {currentQuestion.type === "textarea" ? (
                      <textarea
                        className="project-brief-textarea"
                        value={answers[currentQuestion.id] ?? ""}
                        onChange={(event) => {
                          setValidationError("");
                          setAnswer(currentQuestion.id, event.target.value);
                        }}
                        placeholder={isEN ? currentQuestion.placeholderEN : currentQuestion.placeholderTR}
                      />
                    ) : (
                      <>
                        <p className="project-brief-hint">
                          {currentQuestion.type === "multi" ? copy.multi : copy.single}
                        </p>

                        <div className={`project-brief-options ${currentQuestion.id === "colorPalette" ? "is-palette" : ""}`}>
                          {currentQuestion.options.map((item, index) => {
                            const value = getOptionLabel(item);
                            const selected = currentQuestion.type === "multi"
                              ? (answers[currentQuestion.id] ?? []).includes(item.en)
                              : answers[currentQuestion.id] === item.en;

                            return (
                              <button
                                type="button"
                                key={`${currentQuestion.id}-${item.en}`}
                                className={`project-brief-option ${selected ? "is-selected" : ""} ${item.swatch ? "has-swatches" : ""}`}
                                onClick={() => toggleOption(currentQuestion.id, item, currentQuestion.type === "multi")}
                                aria-pressed={selected}
                              >
                                {item.swatch && (
                                  <span className="project-brief-swatches">
                                    {item.swatch.map((color) => (
                                      <i key={color} style={{ backgroundColor: color }} />
                                    ))}
                                  </span>
                                )}

                                {currentQuestion.id === "typography" && (
                                  <span className={`project-brief-font-sample font-sample-${index}`}>
                                    Aa
                                  </span>
                                )}

                                <span>{value}</span>
                                <i className="project-brief-option-check">
                                  {selected ? "✓" : ""}
                                </i>
                              </button>
                            );
                          })}
                        </div>

                        {/* DOMAIN / HOSTING DETAILS */}
                        <AnimatePresence>
                          {currentQuestion.id === "domainHosting" &&
                            (hasBothHosting || hasDomainOnly || hasHostingOnly) && (
    
                            <motion.div
                              className="project-brief-extra-field"
                              initial={{ opacity: 0, height: 0, y: -8 }}
                              animate={{ opacity: 1, height: "auto", y: 0 }}
                              exit={{ opacity: 0, height: 0, y: -8 }}
                              transition={{ duration: 0.3 }}
                            >
                              <label>
                                {domainHostingLabel.toUpperCase()}
                              </label>

                              <textarea
                                value={answers.domainHostingDetails ?? ""}
                                onChange={(event) => {
                                  setValidationError("");
                                  setAnswer("domainHostingDetails", event.target.value);
                                }}
                                placeholder={
                                    hasBothHosting
                                        ? (isEN ? "https://yourwebsite.com" : "https://websiteniz.com")
                                        : hasDomainOnly
                                          ? (isEN ? "yourdomain.com" : "alanadiniz.com")
                                          : (isEN ? "https://yourhosting.com" : "https://hostingadresiniz.com")
                                    }
                              />
                            </motion.div>
                          )}
                        </AnimatePresence>


                        {/* OTHER — CUSTOM ANSWER */}
                        <AnimatePresence>
                          {isOtherSelected && (
                            <motion.div
                              className="project-brief-extra-field"
                              initial={{ opacity: 0, height: 0, y: -8 }}
                              animate={{ opacity: 1, height: "auto", y: 0 }}
                              exit={{ opacity: 0, height: 0, y: -8 }}
                              transition={{ duration: 0.3 }}
                            >
                              <label>
                                {isEN
                                  ? "TELL US A LITTLE MORE"
                                  : "BİRAZ DAHA DETAY VEREBİLİR MİSİNİZ?"}
                              </label>

                              <textarea
                                value={answers[`${currentQuestion.id}Other`] ?? ""}
                                onChange={(event) =>
                                  setAnswer(
                                    `${currentQuestion.id}Other`,
                                    event.target.value
                                  )
                                }
                                placeholder={
                                  isEN
                                    ? "Describe what you have in mind..."
                                    : "Aklınızdaki fikri veya istediğiniz detayları anlatın..."
                                }
                              />
                            </motion.div>
                          )}
                        </AnimatePresence>

                        {/* DIFFERENT STYLES FOR INDIVIDUAL DESIGNS */}
                        <AnimatePresence>
                          {isIndividualStyleSelected && (
                            <motion.div
                              className="project-brief-extra-field"
                              initial={{ opacity: 0, height: 0, y: -8 }}
                              animate={{ opacity: 1, height: "auto", y: 0 }}
                              exit={{ opacity: 0, height: 0, y: -8 }}
                              transition={{ duration: 0.3 }}
                            >
                              <label>
                                {isEN
                                  ? "TELL US WHICH DESIGN SHOULD HAVE WHICH STYLE"
                                  : "HANGİ TASARIMDA NASIL BİR TARZ İSTEDİĞİNİZİ BELİRTİN"}
                              </label>

                              <p>
                                {isEN
                                  ? "For example: Business card — minimal. Menu — retro and colorful."
                                  : "Örneğin: Kartvizit — minimal. Menü — retro ve renkli."}
                              </p>

                              <textarea
                                value={answers.consistentStyleDetails ?? ""}
                                onChange={(event) =>
                                  setAnswer(
                                    "consistentStyleDetails",
                                    event.target.value
                                  )
                                }
                                placeholder={
                                  isEN
                                    ? "Business card: ...\nMenu: ...\nPackaging: ..."
                                    : "Kartvizit: ...\nMenü: ...\nAmbalaj: ..."
                                }
                              />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </>
                    )}

                    <AnimatePresence>
                        {validationError && (
                            <motion.p
                            className="project-brief-validation-error"
                            initial={{ opacity: 0, y: -6 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -6 }}
                            >
                            {validationError}
                            </motion.p>
                        )}
                        </AnimatePresence>

                        <div className="project-brief-navigation">
                        <button
                            type="button"
                            className="project-brief-back"
                            onClick={goBack}
                        >
                            <ArrowIcon direction="left"/> {copy.back}
                        </button>

                        <button
                            type="button"
                            className="project-brief-next"
                            onClick={handleNext}
                        >
                            {copy.next}
                            <span><ArrowIcon /></span>
                        </button>
                        </div>
                  </motion.section>
                )}


                {stage === "finish" && (
                <motion.section
                    className="project-brief-stage project-brief-finish"
                    key="finish"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.35 }}
                >
                    <span className="project-brief-eyebrow">
                    {isEN ? "ALMOST THERE." : "SON BİR ADIM."}
                    </span>

                    <h1>
                    {isEN ? "WHAT'S NEXT?" : "NASIL DEVAM EDELİM?"}
                    </h1>

                    <p className="project-brief-description">
                    {isEN
                        ? "Your project brief is ready. You can review your answers first or send your project details directly via Instagram."
                        : "Proje özetiniz hazır. Önce cevaplarınızı inceleyebilir veya proje detaylarınızı doğrudan Instagram üzerinden gönderebilirsiniz."}
                    </p>

                    <div className="project-brief-finish-actions">
                    <button
                        type="button"
                        className="project-brief-finish-option"
                        onClick={() => setStage("review")}
                    >
                        <span className="project-brief-finish-number">01</span>

                        <span className="project-brief-finish-content">
                        <strong>
                            {isEN ? "REVIEW MY PROJECT BRIEF" : "PROJE ÖZETİMİ İNCELE"}
                        </strong>

                        <small>
                            {isEN
                            ? "Take a final look at your answers."
                            : "Cevaplarınıza son bir kez göz atın."}
                        </small>
                        </span>

                        <span className="project-brief-finish-arrow"><ArrowIcon /></span>
                    </button>

                    <button
                        type="button"
                        className="project-brief-finish-option is-primary"
                        onClick={sendBrief}
                    >
                        <span className="project-brief-finish-number">02</span>

                        <span className="project-brief-finish-content">
                        <strong>
                            {isEN
                            ? "COPY BRIEF & CONTINUE VIA INSTAGRAM DM"
                            : "ÖZETİ KOPYALA VE INSTAGRAM DM İLE DEVAM ET"}
                        </strong>

                        <small>
                            {isEN
                            ? "Your answers will be copied before Instagram opens."
                            : "Instagram açılmadan önce cevaplarınız kopyalanır."}
                        </small>
                        </span>

                        <span className="project-brief-finish-arrow"><ArrowIcon /></span>
                    </button>
                    </div>

                    <div className="project-brief-navigation">
                    <button
                        type="button"
                        className="project-brief-back"
                        onClick={goBack}
                    >
                        <ArrowIcon direction="left"/> {copy.back}
                    </button>
                    </div>
                </motion.section>
                )}

                {stage === "review" && (
                  <motion.section
                    className="project-brief-stage project-brief-review"
                    key="review"
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -18 }}
                    transition={{ duration: 0.35 }}
                  >
                    <span className="project-brief-eyebrow">{copy.eyebrow}</span>
                    <h1>{copy.summary}</h1>
                    <p className="project-brief-description">{copy.summaryText}</p>

                    <div className="project-brief-review-service">
                      <span>{isEN ? "SELECTED SERVICE" : "SEÇİLEN HİZMET"}</span>
                      <strong>{isEN ? currentService.en : currentService.tr}</strong>
                    </div>

                    <div className="project-brief-review-list">
                      {questions
                        .filter((item) => item.type !== "action")
                        .map((item, index) => (
                          <div className="project-brief-review-item" key={item.id}>
                            <span className="project-brief-review-number">
                              {String(index + 1).padStart(2, "0")}
                            </span>
                            <div>
                              <h3>{isEN ? item.en : item.tr}</h3>
                              <p>{getAnswerLabel(item)}</p>
                            </div>
                          </div>
                        ))}
                    </div>

                    <div className="project-brief-navigation">
                      <button
                        type="button"
                        className="project-brief-back"
                        onClick={goBack}
                      >
                        <ArrowIcon direction="left"/> {copy.back}
                      </button>

                      <button
                        type="button"
                        className="project-brief-next"
                        onClick={sendBrief}
                      >
                        {copy.send}
                        <span><ArrowIcon /></span>
                      </button>
                    </div>

                    <button
                      type="button"
                      className="project-brief-another"
                      onClick={startAnother}
                    >
                      + {copy.another}
                    </button>
                  </motion.section>
                )}
              </AnimatePresence>

              <div className="project-brief-bottom">
                <span>{copy.footer}</span>
                <button type="button" onClick={onClose}>
                  {copy.close} ×
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default ProjectBrief;
