import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import "../styles/work.css";


function ArrowIcon({ direction = "right" }) {
  const rotations = {
    right: 0,
    down: 90,
    left: 180,
    up: -90,
  };

  if (direction === "both") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M5 12H19M5 12L10 7M5 12L10 17M19 12L14 7M19 12L14 17"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{
        transform: `rotate(${rotations[direction]}deg)`,
      }}
    >
      <path
        d="M5 12H19M12 5L19 12L12 19"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}


const portfolio = [
  {
    id: "development",
    title: "WEB DEVELOPMENT",
    subtitle: "Building digital experiences.",
    projects: [
      {
        id: "dev-01",
        title: "THE OTHER HOURS. — PERSONAL PORTFOLIO WEBSITE",
        description: "A personal website designed and developed from scratch, combining creative visuals, interactive elements and a distinctive digital identity.",
        year: "2026",
        tools: "React.js · JavaScript · CSS3 - Motion - Responsive Web Design",
        images: [
          "/work/web-development/project-01/Ekran görüntüsü 2026-11-26 055049-optimized.webp",
          "/work/web-development/project-01/Ekran görüntüsü 2026-11-25 052144-optimized.webp",
          "/work/web-development/project-01/Ekran-görüntüsü-2026-12-04-034521.webp",
          "/work/web-development/project-01/Ekran görüntüsü 2026-11-25 052221-optimized.webp",
          "/work/web-development/project-01/Ekran görüntüsü 2026-11-25 052236-optimized.webp",
          "/work/web-development/project-01/Ekran görüntüsü 2026-11-25 052253-optimized.webp",
          "/work/web-development/project-01/Ekran görüntüsü 2026-11-26 055216-optimized.webp",
          "/work/web-development/project-01/Ekran görüntüsü 2026-11-26 055336-optimized.webp",
          "/work/web-development/project-01/Ekran-görüntüsü-2026-12-04-034221.webp",
          "/work/web-development/project-01/Ekran-görüntüsü-2026-12-04-034233.webp",
        ],
        imageDescriptions: [
        {
            EN: "The homepage introduces the portfolio, featuring bilingual language support and intuitive navigation to the About Me and My Work sections.",
            TR: "Portfolyonun ana giriş sayfası; çift dilli dil desteği ve About Me ile My Work bölümlerine kolay erişim sağlayan sezgisel bir gezinme deneyimi sunar.",
        },
        {
            EN: "An introduction to my background and creative identity, featuring a link to the More About Me page and an overview of my creative fields.",
            TR: "Kişisel geçmişimi ve yaratıcı kimliğimi tanıtan bu bölüm, More About Me sayfasına yönlendirme ve yaratıcı alanlarıma genel bir bakış sunar.",
        },
        {
            EN: "A space dedicated to the thoughts that guide my creative journey and the music that accompanies me throughout the process.",
            TR: "Yaratıcı yolculuğuma yön veren düşüncelere ve üretim sürecime eşlik eden müziklere ayrılmış kişisel bir alan.",
        },
        {
            EN: "A closer look at my personal and professional background, featuring a bilingual CV download option alongside my education and experience.",
            TR: "Kişisel ve profesyonel geçmişime daha yakından bir bakış; Türkçe ve İngilizce CV indirme seçeneğinin yanı sıra eğitim ve deneyim bilgilerimi içerir.",
        },
        {
            EN: "An overview of my certifications and selected projects. Each certificate can be opened individually to explore its original visual document.",
            TR: "Sertifikalarımı ve seçili projelerimi bir araya getiren bu bölümde, her sertifika kendi orijinal görsel belgesi üzerinden ayrı ayrı incelenebilir.",
        },
        {
            EN: "A categorized overview of my technical skills, covering web development, databases, programming, and tools & environments, alongside my interests and social links.",
            TR: "Web development, veritabanları, programlama ve araçlar & ortamlar başlıkları altında teknik yetkinliklerimi, ilgi alanlarımı ve sosyal bağlantılarımı bir araya getirir.",
        },
        {
            EN: "A curated collection of web development projects presented through an interactive carousel. Images and videos can be explored by dragging, using navigation arrows, or clicking individual items. Videos play during carousel rotation.",
            TR: "Web development projelerimden oluşan seçilmiş bir koleksiyon. Sürükleme, gezinme okları veya görsellere tıklama yoluyla incelenebilen interaktif bir carousel yapısına sahiptir. Videolar carousel hareketi sırasında oynatılır.",
        },
        {
            EN: "Selected web design and graphic design projects displayed in interactive carousels, allowing visitors to browse through visual content using drag gestures, navigation arrows, or direct selection.",
            TR: "Web design ve graphic design alanlarındaki seçilmiş çalışmalarımı interaktif carousel yapılarıyla sunar. Ziyaretçiler içerikleri sürükleme, gezinme okları veya doğrudan seçim yoluyla keşfedebilir.",
        },
        {
            EN: "An interactive project preview that brings together project visuals, videos, and descriptions. Visitors can browse between projects, explore their media in a gallery-style layout, and access more information through the View Details button.",
            TR: "Proje görsellerini, videolarını ve açıklamalarını bir araya getiren interaktif bir önizleme alanı. Ziyaretçiler projeler arasında geçiş yapabilir, içerikleri galeri düzeninde inceleyebilir ve View Details butonuyla daha fazla bilgiye ulaşabilir.",
        },
        {
            EN: "A detailed presentation of the selected project, featuring its title, description, year, tools, and technologies. Images support zoom interaction, while videos play automatically and can be paused or controlled.",
            TR: "Seçilen projenin başlığını, açıklamasını, yılını, kullanılan araçlarını ve teknolojilerini içeren detaylı bir sunum alanı. Görseller yakınlaştırılabilir; videolar otomatik oynatılır ve duraklatılarak kontrol edilebilir.",
        },
      ]
      },
      {
        id: "dev-02",
        title: "KOFI. - CAFE BRAND & WEB CONCEPT ",
        description: "A personal website designed and developed from scratch, combining creative visuals, interactive elements and a distinctive digital identity.",
        year: "2026",
        tools: "React.js · Vite · JavaScript · CSS3 · Motion · Responsive Web Design · HTML5/JSX",
        images: [
          "/work/web-development/project-02/Ekran-görüntüsü-2026-12-08-214048.webp",
          "/work/web-development/project-02/Ekran-görüntüsü-2026-12-08-214101.webp",
          "/work/web-development/project-02/Ekran-görüntüsü-2026-12-08-214111.webp",
          "/work/web-development/project-02/Ekran-görüntüsü-2026-12-08-214126.webp",
          "/work/web-development/project-02/Ekran-görüntüsü-2026-12-08-214150.webp",
          "/work/web-development/project-02/Ekran-görüntüsü-2026-12-08-214445.webp",
          "/work/web-development/project-02/Ekran-görüntüsü-2026-12-08-214512.webp",
        ],
        imageDescriptions: [
        {
            EN: "A single-page navigation system with interactive section links, a language toggle between English and Turkish, and direct social media integration. The hero section includes an animated infinite marquee, while interactive links allow users to navigate directly to the About section.",
            TR: "Etkileşimli bölüm bağlantıları, İngilizce ve Türkçe arasında geçiş sağlayan dil seçeneği ve doğrudan sosyal medya yönlendirmeleriyle oluşturulmuş tek sayfalı bir navigasyon yapısı. Ana sayfada sürekli kayan animasyonlu bir metin alanı bulunurken etkileşimli bağlantılar kullanıcıların Hakkımızda bölümüne doğrudan ulaşmasını sağlıyor.",
        },
        {
            EN: "An introduction to my background and creative identity, featuring a link to the More About Me page and an overview of my creative fields.",
            TR: "Web sitesinin farklı bölümlerini bağlantı tabanlı kaydırma sistemiyle birbirine bağlayan etkileşimli bir navigasyon yapısı. Dünyamızı Keşfet bağlantısı, kullanıcıların Etkinlikler bölümüne doğrudan ulaşmasını sağlayarak içerikler arasında kesintisiz geçiş sunuyor.",
        },
        {
            EN: "A dynamically rendered menu structure built around categorized product data. Menu categories and their respective items are generated from structured data arrays, while interactive navigation connects the section to the full digital menu experience.",
            TR: "Kategorilere ayrılmış ürün verileri üzerinden dinamik olarak oluşturulan bir menü yapısı. Menü kategorileri ve bunlara ait ürünler yapılandırılmış veri dizileri kullanılarak ekrana aktarılırken etkileşimli yönlendirme, kullanıcıları kapsamlı dijital menü deneyimine ulaştırıyor.",
        },
        {
            EN: "An interactive menu overlay triggered by the Explore Full Menu button. Users can navigate between two menu pages using previous and next controls, with the active page updating dynamically. A close interaction allows users to exit the overlay and return to the main page without leaving the current website.",
            TR: "Tüm Menüyü Keşfet butonuyla açılan etkileşimli bir menü ekranı. Kullanıcılar önceki ve sonraki sayfa kontrolleri aracılığıyla iki menü sayfası arasında geçiş yapabilir. Aktif sayfa dinamik olarak güncellenirken kapatma kontrolü, mevcut web sitesinden ayrılmadan ana sayfaya geri dönülmesini sağlıyor.",
        },
        {
            EN: "An interactive 3D loyalty card experience powered by pointer-based drag controls. Users can click and drag the card horizontally to rotate it, revealing its front and back sides. The card's displayed side and accompanying information update dynamically according to its rotation.",
            TR: "İşaretçi tabanlı sürükleme kontrolleriyle oluşturulmuş etkileşimli bir 3D müdavim kartı deneyimi. Kullanıcılar kartı yatay yönde tıklayıp sürükleyerek döndürebilir ve ön ile arka yüzünü görüntüleyebilir. Kartın dönüş açısına bağlı olarak görünen yüzü ve beraberindeki bilgilendirme alanı dinamik biçimde güncelleniyor.",
        },
        {
            EN: "A dynamic event slider that automatically updates its images, titles, categories, and descriptions every three seconds. Users can also navigate between events manually using arrow controls and pagination indicators. The section is complemented by an additional interactive link directing users to Instagram.",
            TR: "Görselleri, başlıkları, kategorileri ve açıklamaları her üç saniyede bir otomatik olarak güncellenen dinamik bir etkinlik kaydırıcısı. Kullanıcılar ok kontrolleri ve sayfa göstergeleri aracılığıyla etkinlikler arasında manuel olarak da geçiş yapabilir. Bölüm ayrıca kullanıcıları Instagram'a yönlendiren etkileşimli bir bağlantıyla destekleniyor.",
        },
        {
            EN: "An integrated contact section featuring direct Instagram navigation and location information. The footer includes an interactive Back to Top control, allowing users to quickly return to the beginning of the page, alongside external social media links.",
            TR: "Doğrudan Instagram yönlendirmeleri ve konum bilgilerini içeren bütünleşik bir iletişim bölümü. Footer alanında bulunan etkileşimli Yukarı Dön kontrolü kullanıcıların sayfanın başlangıcına hızlıca dönmesini sağlarken sosyal medya bağlantıları da harici yönlendirme işlevi görüyor.",
        },
      ]
      },
    ],
  },
  {
    id: "design",
    title: "WEB DESIGN",
    subtitle: "Interfaces with a purpose.",
    projects: [
      {
        id: "design-01",
        title: "THE OTHER HOURS. - WEB DESIGN",
        description: "A personal website designing with color theme, fonts and slides.",
        year: "2026",
        tools: "UI Design - Motion - Vite - Figma - JavaScript/JSX - CSS - Illustrator - After Effects",
        images: [
          "/work/web-design/project-01/1-optimized.webp",
          "/work/web-design/project-01/2-optimized.webp",
          "/work/web-design/project-01/Syne BOLD (2)-optimized.webp",
          "/work/web-design/project-01/COLORPALETTE-optimized.webp",
          "/work/web-design/project-01/Minimalist Masaüstünde Dijital Tasarım-optimized.webp",
          "/work/web-design/project-01/COLOR.webp",
        ],
        videos: [
            {
                src: "/home-background-fixed-no-white-start.mp4",
            },
            {
                src: "/work/web-design/project-01/the-other-hours-clean-website.mp4",
            },
            {
                src: "/work/web-design/project-01/6_transition_clips_cropped-optimized.mp4",
            },
        ],
        imageDescriptions: [
        {
            EN: "Syne Bold is used in primary headings to establish a strong visual hierarchy. Its distinctive character brings prominence to headlines while reinforcing the modern and experimental atmosphere of the design.",
            TR: "Syne Bold, ana başlıklarda güçlü bir görsel hiyerarşi oluşturmak amacıyla kullanıldı. Kendine özgü karakteriyle başlıkları ön plana çıkarırken, tasarımın modern ve deneysel atmosferini destekliyor.",
        },
        {
            EN: "DM Sans was chosen to prioritize readability and simplicity throughout the website's textual elements. Used for descriptions, subheadings, and supporting text, it creates a balanced and seamless typographic structure across the design.",
            TR: "DM Sans, web sitesinin metinsel iletişiminde okunabilirliği ve sadeliği ön planda tutmak için tercih edildi. Açıklamalar, ara başlıklar ve destekleyici metinlerde kullanılarak tasarımın genelinde dengeli ve akıcı bir tipografik yapı oluşturuyor.",
        },
        {
            EN: "Syne ExtraBold is used for my name, one of the most distinctive elements of my personal identity. Its bold character and striking weight transform it into a personal signature while adding a distinctive personality to the website's visual identity.",
            TR: "Syne ExtraBold, kişisel kimliğimin en belirgin unsurlarından biri olan ismimde kullanıldı. Güçlü karakteri ve dikkat çekici ağırlığıyla kişisel imzaya dönüşürken, web sitesinin görsel kimliğine de özgün bir karakter kazandırıyor.",
        },
        {
            EN: "A color palette combining dark tones with vibrant gradients was developed to establish the website's visual identity. The strong contrast of black blends with the energetic shades of red, fuchsia, and orange, creating a modern, dynamic, and experimental atmosphere. Lighter tones balance the vivid colors, maintaining readability and visual consistency throughout the design.",
            TR: "Web sitesinin görsel kimliğini oluşturmak için koyu tonlar ve canlı renk geçişlerinden oluşan bir renk paleti tercih edildi. Siyahın güçlü kontrastı; kırmızı, fuşya ve turuncunun enerjik tonlarıyla bir araya gelerek modern, dinamik ve deneysel bir atmosfer oluşturuyor. Açık tonlar ise bu yoğun renk kullanımını dengeleyerek tasarımın okunabilirliğini ve görsel bütünlüğünü koruyor.",
        },
        {
            EN: "The website was designed to provide a consistent and seamless user experience across different devices, including desktop computers, tablets, and mobile phones. Its responsive layout adapts to various screen sizes while preserving the visual identity, typography, color palette, and overall design structure. This approach ensures accessibility, readability, and visual consistency across all devices.",
            TR: "Web sitesi; masaüstü bilgisayar, tablet ve mobil cihazlar dahil olmak üzere farklı ekranlarda tutarlı ve kesintisiz bir kullanıcı deneyimi sunacak şekilde tasarlandı. Duyarlı tasarım yapısı, görsel kimliği, tipografiyi, renk paletini ve genel tasarım bütünlüğünü koruyarak farklı ekran boyutlarına uyum sağlıyor. Bu yaklaşım sayesinde tüm cihazlarda erişilebilirlik, okunabilirlik ve görsel tutarlılık sağlanıyor.",
        },
        {
            EN: "A bilingual interface designed to provide a seamless experience in both English and Turkish, maintaining visual consistency, accessibility and usability across languages.",
            TR: "İngilizce ve Türkçe dillerinde kesintisiz bir kullanıcı deneyimi sunmak üzere tasarlanmış; her iki dilde de görsel bütünlüğü, erişilebilirliği ve kullanım kolaylığını koruyan çift dilli arayüz.",
        },
        {
            EN: "A custom background animation was created using Adobe Illustrator and After Effects to enhance the visual identity of the homepage. Designed as an MP4 video, it features fluid color movements and dynamic transitions, adding depth and motion while complementing the overall atmosphere of the design.",
            TR: "Ana sayfanın görsel kimliğini güçlendirmek amacıyla Adobe Illustrator ve After Effects kullanılarak özel bir arka plan animasyonu tasarlandı. MP4 formatında hazırlanan bu animasyon, akışkan renk hareketleri ve dinamik geçişlerle sayfaya derinlik ve hareket kazandırırken, tasarımın genel atmosferini tamamlıyor.",
        },  
        {
            EN: "A three-dimensional showcase was created to present portfolio projects in a more dynamic and engaging way. Images and videos are displayed through a slow, continuous rotation, adding depth and fluidity to the portfolio. Combining automatic motion with manual interaction, this feature offers an immersive and cohesive way to explore the showcased work.",
            TR: "Portfolyo çalışmalarını daha dinamik ve etkileyici bir şekilde sergilemek amacıyla üç boyutlu bir vitrin düzeni oluşturuldu. Görseller ve videolar, yavaş ve kesintisiz bir dönme hareketiyle sergilenerek portfolyoya derinlik ve akıcılık kazandırıyor. Otomatik hareketin yanı sıra manuel olarak da kontrol edilebilen bu yapı, projelerin etkileşimli ve bütüncül bir deneyimle keşfedilmesini sağlıyor.",
        },    
        {
            EN: "Custom page transition animations were implemented to create a smoother and more engaging navigation experience throughout the website. Triggered by button interactions, these animations establish a seamless visual flow between outgoing and incoming pages, adding fluidity, dynamism, and consistency to the overall user experience.",
            TR: "Web sitesinde sayfalar arası geçişleri daha akıcı ve etkileyici hâle getirmek amacıyla özel geçiş animasyonları kullanıldı. Buton etkileşimleriyle tetiklenen bu animasyonlar, mevcut sayfanın kapanışından yeni sayfanın açılışına kadar kesintisiz bir görsel akış oluşturarak kullanıcı deneyimine dinamizm ve bütünlük kazandırıyor.",
        },   
        ]
      },
      {
        id: "design-02",
        title: "KOFI. — VISUAL IDENTITY & WEB DESIGN",
        description: "A personal website designing with color theme, fonts and slides.",
        year: "2026",
        tools: "UI Design - Motion - Vite - Figma - JavaScript/JSX - CSS - Illustrator - After Effects",
        images: [
          "/work/web-design/project-02/1 (1).webp",
          "/work/web-design/project-02/6.webp",
          "/work/web-design/project-02/2 (1).webp",
          "/work/web-design/project-02/3 (1).webp",
          "/work/web-design/project-02/4 (1).webp",
          "/work/web-design/project-02/5 (1).webp",
        ],    
        videos: [
            {
                src: "/work/web-design/project-02/KOFI-website-1.75x.mp4",
            },
        ],    
        imageDescriptions: [
        {
            EN: "The primary color palette defining KOFI.'s visual identity. The colors were selected to complement the brand's warm and natural atmosphere.",
            TR: "KOFI. web sitesinin görsel kimliğini oluşturan ana renk paleti. Renkler, markanın sıcak ve doğal atmosferini destekleyecek şekilde bir araya getirildi.",
        },
        {
            EN: "A preview of the language switcher interface, allowing users to switch between English and Turkish throughout the website.",
            TR: "Web sitesinde İngilizce ve Türkçe arasında geçiş yapmayı sağlayan dil seçeneğinin arayüz üzerindeki görünümü.",
        },
        {
            EN: "Boldonse is a bold, distinctive display typeface that reflects KOFI.'s brand personality. Used in the brand logo and prominent headings, it gives the visual identity a recognizable character.",
            TR: "Boldonse, KOFI. markasının karakterini yansıtan güçlü ve dikkat çekici bir display fontudur. Marka logosunda ve büyük başlıklarda kullanılan bu font, görsel kimliğe kendine özgü bir görünüm kazandırır.",
        },
        {
            EN: "Playfair Display is a serif typeface used in descriptive and editorial content. It adds an elegant and distinctive touch to the overall design.",
            TR: "Playfair Display, açıklama metinlerinde ve editoryal içeriklerde kullanılan serif bir fonttur. Tasarıma zarif ve karakteristik bir dokunuş katar.",
        },
        {
            EN: "DM Sans is the primary typeface used throughout the website's interface and general content. Its clean and readable design supports the user experience and maintains visual consistency.",
            TR: "DM Sans, web sitesinin genel metinlerinde ve arayüzünde kullanılan ana fonttur. Sade ve okunabilir yapısıyla kullanıcı deneyimini destekler ve tasarımın bütünlüğünü sağlar.",
        },
        {
            EN: "DM Mono is a monospaced typeface used for navigation, small labels, and technical details. It adds a structured, minimal, and technical feel to the design.",
            TR: "DM Mono, navigasyon menüsü, küçük etiketler ve teknik detaylarda kullanılan monospaced bir fonttur. Tasarıma düzenli, minimal ve teknik bir görünüm kazandırır.",
        },    
        {
            EN: "A motion showcase presenting KOFI.'s overall website design, page layouts, and transitions between sections. Visual consistency and user experience are brought together through motion and interaction.",
            TR: "KOFI. web sitesinin genel tasarımını, sayfa düzenini ve bölümler arasındaki geçişleri gösteren hareketli bir sunum. Görsel bütünlük ve kullanıcı deneyimi, hareketli detaylarla birlikte ele alındı.",
        }, 
        ]
      },
    ],
  },
  {
    id: "graphic",
    title: "GRAPHIC DESIGN",
    subtitle: "Visuals beyond the ordinary.",
    projects: [
      {
        id: "graphic-01",
        title: "PERSONAL BRAND IDENTITY — BUSINESS CARD DESIGN",
        description: "A personal business card design created as an extension of my visual identity. Combining experimental typography, vibrant colors and a custom QR code that connects the physical design to my digital portfolio.",
        year: "2026",
        tools: "Photoshop · Illustrator - Canva - Branding - QR Code Integration",
        images: [
          "/work/graphic-design/project-01/yeni-optimized.webp",
          "/work/graphic-design/project-01/kart2.webp",
        ],
      },
      {
        id: "graphic-02",
        title: "POETRY BOOK — EDITORIAL DESIGN",
        description: "An independent poetry book project, combining personal writing with experimental typography, visual storytelling and editorial design.",
        year: "2026",
        tools: "Graphic Design · Branding - Canva - Illustrator",
        images: [
          "/work/graphic-design/project-01/1-optimized.webp",
          "/work/graphic-design/project-01/36-optimized.webp",
        ],
      },
      {
        id: "graphic-03",
        title: "KOFI. — A BRAND IN EVERY VISUAL DETAIL",
        description: "A cohesive visual identity developed to establish KOFI.'s character across different touchpoints. From its color palette and typography to its graphic elements, every detail was designed to create a consistent and recognizable brand experience.",
        year: "2026",
        tools: "Graphic Design · Branding - Canva - Illustrator - Photoshop",
        images: [
          "/work/graphic-design/project-01/Paragraf metniniz-optimized.webp",
          "/work/graphic-design/project-01/MENU-optimized.webp",
          "/work/graphic-design/project-01/COLOR-optimized.webp",
          "/work/graphic-design/project-01/Paragraf metniniz.webp",
          "/work/graphic-design/project-01/COLOR (2)-optimized.webp"
        ],
        imageDescriptions: [
        {
            EN: "Designed as the core element of KOFI.'s visual identity, the logo combines bold typography with a distinctive character. Its simple yet expressive structure creates a strong visual presence while reflecting the brand's contemporary and laid-back personality.",
            TR: "KOFI.'nin görsel kimliğinin merkezinde yer alan logo, güçlü tipografik yapısı ve kendine özgü karakteriyle tasarlandı. Sade ancak etkileyici formu, markanın çağdaş ve rahat kimliğini yansıtırken güçlü bir görsel duruş oluşturuyor.",
        },
        {
            EN: "A digital menu designed to make the ordering experience both intuitive and visually engaging. By combining clear information hierarchy with KOFI.'s distinctive visual identity, the menu creates a seamless connection between functionality and aesthetics.",
            TR: "Sipariş deneyimini hem anlaşılır hem de görsel açıdan etkileyici hâle getirmek amacıyla tasarlanan dijital menü, işlevsellik ve estetiği bir araya getiriyor. Açık bir bilgi hiyerarşisi, KOFI.'nin özgün görsel kimliğiyle bütünleştirilerek kullanıcı dostu bir deneyim oluşturuldu.",
        },
        {
            EN: "Designed to strengthen the relationship between KOFI. and its regular customers, the loyalty card brings together functionality and brand consistency. Its visual design transforms a simple customer reward system into another recognizable part of the KOFI. experience.",
            TR: "KOFI. ile düzenli müşterileri arasındaki bağı güçlendirmek amacıyla tasarlanan müdavim kartı, işlevselliği marka bütünlüğüyle bir araya getiriyor. Basit bir müşteri sadakat uygulamasını, KOFI. deneyiminin tanınabilir ve tamamlayıcı bir parçasına dönüştürüyor.",
        },
        {
            EN: "A cohesive packaging and promotional design collection developed to extend KOFI.'s visual identity beyond the café environment. The collection includes takeaway cups for hot and cold beverages, a reusable canvas tote bag, and a branded paper bag. By combining a consistent color palette, distinctive typography, and playful graphic elements, each design reinforces the brand's identity across different touchpoints.",
            TR: "KOFI.'nin görsel kimliğini kafe ortamının ötesine taşımak amacıyla bütünlüklü bir ambalaj ve promosyon tasarımı koleksiyonu oluşturuldu. Koleksiyon; sıcak ve soğuk içecekler için take-away bardakları, yeniden kullanılabilir bez çanta ve markaya özel karton çanta tasarımlarını kapsıyor. Tutarlı renk paleti, özgün tipografi ve dinamik grafik öğelerin bir araya getirilmesiyle her tasarımın marka kimliğini farklı kullanım alanlarında yansıtması hedeflendi.",
        },
        {
            EN: "A playful extension of KOFI.'s visual identity, developed through expressive typography, graphic compositions, and bold visual elements. The sticker collection gives the brand a more dynamic personality, allowing its visual language to exist beyond traditional brand applications.",
            TR: "KOFI.'nin görsel kimliğinin daha özgür ve eğlenceli bir uzantısı olarak tasarlanan sticker seti; ifade gücü yüksek tipografi, grafik kompozisyonlar ve dikkat çekici görsel öğelerden oluşuyor. Markanın görsel dilini geleneksel kurumsal uygulamaların ötesine taşıyarak daha dinamik bir karakter kazandırıyor.",
        },
        ]
      },
      {
        id: "graphic-04",
        title: "MIDYE — LOGO VARIATIONS",
        description: "A cohesive visual identity developed to establish KOFI.'s character across different touchpoints. From its color palette and typography to its graphic elements, every detail was designed to create a consistent and recognizable brand experience.",
        year: "2026",
        tools: "Graphic Design · Branding - Canva - Illustrator - Photoshop",
        images: [
          "/work/graphic-design/project-02/1.webp",
          "/work/graphic-design/project-02/2.webp",
          "/work/graphic-design/project-02/3.webp",
          "/work/graphic-design/project-02/4.webp",
          "/work/graphic-design/project-02/5.webp"
        ],
        imageDescriptions: [
        {
            EN: "The MIDYE logo was created by digitizing an original seashell print, bringing a natural texture into the brand's visual identity.",
            TR: "MIDYE logosu, gerçek bir deniz kabuğundan alınan özgün baskının dijital ortama aktarılmasıyla oluşturuldu. Böylece markanın görsel kimliğine doğal bir doku kazandırıldı.",
        },
        {
            EN: "A window application showcasing how the MIDYE logo integrates into the venue's exterior and becomes part of its visual presence.",
            TR: "MIDYE logosunun mekânın dış cephesine nasıl entegre olduğunu ve görsel kimliğinin bir parçası hâline geldiğini gösteren cam uygulaması.",
        },
        {
            EN: "A branded napkin design that brings the MIDYE. identity into everyday details of the customer experience.",
            TR: "MIDYE görsel kimliğini müşteri deneyiminin günlük detaylarına taşıyan markalı peçete tasarımı.",
        },
        {
            EN: "A dimensional signage application demonstrating how the MIDYE logo translates into a physical storefront element.",
            TR: "MIDYE logosunun üç boyutlu bir tabela uygulamasına dönüştürülerek mekânın dış cephesinde nasıl konumlandığını gösteren tasarım.",
        },
        {
            EN: "A custom coaster design featuring the MIDYE logo, extending the brand identity to one of the venue's essential serving elements.",
            TR: "MIDYE logosunu öne çıkaran ve marka kimliğini mekânın temel servis ürünlerinden birine taşıyan özel bardak altlığı tasarımı.",
        },
        ]
      },
    ],
  },
];


function getProjectMedia(project) {
  const images = (project.images || []).map((src, index) => ({
    type: "image",
    src,
    id: `${project.id}-image-${index}`,
  }));

  const videos = (project.videos || []).map((video, index) => ({
    type: "video",
    src: video.src,
    poster: video.poster,
    id: `${project.id}-video-${index}`,
  }));

  return [...images, ...videos];
}

function WorkPage({ language, setActivePage, isActive }) {
  const isEN = language === "EN";
  const rotationRef = useRef({});
  const carouselRefs = useRef({});
  const [selectedProject, setSelectedProject] = useState(null);
  const [stage, setStage] = useState("main");
  const [activeImage, setActiveImage] = useState(0);
  const selectedProjectMedia = useMemo(() => {
    return selectedProject
      ? getProjectMedia(selectedProject)
      : [];
  }, [selectedProject]);
  const [zoom, setZoom] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedProjectIndex, setSelectedProjectIndex] = useState(0);

  const dragRef = useRef({
    active: false,
    startX: 0,
    moved: false,
  });

  const translations = {
  EN: {
    labels: {
      main: "SELECTED WORKS.",
      description: "A collection of things I've created.",
      details: "VIEW DETAILS",
      year: "YEAR",
      tools: "TOOLS & TECHNOLOGIES",
      project: "PROJECT DETAILS",
      drag: "DRAG TO EXPLORE",
      backHome: "BACK HOME",
      zoomIn: "CLICK TO ZOOM IN ↗",
      zoomOut: "CLICK TO ZOOM OUT",
      previous: "Previous image",
      next: "Next image",
      closeGallery: "Close gallery",
      closeDetails: "Close details",
      eyebrowPortfolio: "PORTFOLIO",
      eyebrowSelected: "SELECTED PROJECT",
    },

    categories: {
      development: {
        title: "WEB DEVELOPMENT",
        subtitle: "Building digital experiences.",
      },
      design: {
        title: "WEB DESIGN",
        subtitle: "Interfaces with a purpose.",
      },
      graphic: {
        title: "GRAPHIC DESIGN",
        subtitle: "Visuals beyond the ordinary.",
      },
    },

    projects: {
      "dev-01": {
        title: "THE OTHER HOURS. — PERSONAL PORTFOLIO WEBSITE",
        description:
          "A personal website designed and developed from scratch, combining creative visuals, interactive elements and a distinctive digital identity.",
        tools: "React.js - JavaScript - CSS3 - Motion - Responsive Web Design",
      },

      "dev-02": {
        title: "KOFI. - CAFE BRAND & WEB CONCEPT ",
        description: "A personal website designed and developed from scratch, combining creative visuals, interactive elements and a distinctive digital identity.",
        tools: "React.js · Vite · JavaScript · CSS3 · Motion · Responsive Web Design · HTML5/JSX",
      },

      "design-01": {
        title: "THE OTHER HOURS. - WEB DESIGN",
        description:
          "A visual exploration of phonts.",
        tools: "UI Design - Motion - Vite - Figma - JavaScript/JSX - CSS - Illustrator - After Effects",
      },

      "graphic-01": {
        title: "PERSONAL BRAND IDENTITY — BUSINESS CARD DESIGN",
        description:
          "A personal business card design created as an extension of my visual identity. Combining experimental typography, vibrant colors and a custom QR code that connects the physical design to my digital portfolio.",
        tools: "Photoshop - Illustrator - Canva - Branding - QR Code Integration",
      },

      "graphic-02": {
        title: "POETRY BOOK — EDITORIAL DESIGN",
        description:
          "An independent poetry book project, combining personal writing with experimental typography, visual storytelling and editorial design.",
        tools: "Graphic Design - Branding - Canva - Illustrator",
      },

      "graphic-03": {
        title: "KOFI. — A BRAND IN EVERY VISUAL DETAIL",
        description:
          "A cohesive visual identity developed to establish KOFI.'s character across different touchpoints. From its color palette and typography to its graphic elements, every detail was designed to create a consistent and recognizable brand experience.",
        tools: "Graphic Design · Branding - Canva - Illustrator - Photoshop",
      },
    },
  },

  TR: {
    labels: {
      main: "SEÇİLMİŞ ÇALIŞMALAR.",
      description: "Ortaya çıkardığım çalışmalardan bir seçki.",
      details: "DETAYLI İNCELE",
      year: "YIL",
      tools: "ARAÇLAR & TEKNOLOJİLER",
      project: "PROJE DETAYLARI",
      drag: "KEŞFETMEK İÇİN SÜRÜKLE",
      backHome: "ANA SAYFAYA DÖN",
      zoomIn: "YAKINLAŞTIRMAK İÇİN TIKLA ↗",
      zoomOut: "UZAKLAŞTIRMAK İÇİN TIKLA",
      previous: "Önceki görsel",
      next: "Sonraki görsel",
      closeGallery: "Galeriyi kapat",
      closeDetails: "Detayları kapat",
      eyebrowPortfolio: "PORTFÖY",
      eyebrowSelected: "SEÇİLMİŞ PROJE",
    },

    categories: {
      development: {
        title: "WEB GELİŞTİRME",
        subtitle: "Dijital deneyimler oluşturuyorum.",
      },
      design: {
        title: "WEB TASARIMI",
        subtitle: "Amaca yönelik arayüzler.",
      },
      graphic: {
        title: "GRAFİK TASARIM",
        subtitle: "Alışılmışın ötesinde görseller.",
      },
    },

    projects: {
      "dev-01": {
        title: "THE OTHER HOURS. — KİŞİSEL PORTFÖY WEB SİTESİ",
        description:
          "Yaratıcı görselleri, etkileşimli öğeleri ve kendine özgü dijital kimliği bir araya getiren, sıfırdan tasarlanıp geliştirilen kişisel bir web sitesi.",
        tools: "React.js - JavaScript - CSS3 - Motion - Duyarlı Web Tasarımı",
      },

      "design-01": {
        title: "THE OTHER HOURS. - WEB TASARIMI",
        description:
          "Bireysel web sitemin dijital arayüzleri, sayfa düzenleri, renk paletleri, kullanılan fontlar ve kullanıcı odaklı tasarım üzerine görsel bir keşif.",
        tools: "Arayüz Tasarımı - Motion - Vite - Figma - JavaScript/JSX - CSS - Illustrator - After Effects",
      },

      "graphic-01": {
        title: "KİŞİSEL MARKA KİMLİĞİ — KARTVİZİT TASARIMI",
        description:
          "Kişisel görsel kimliğimin bir uzantısı olarak tasarladığım kartvizit projesi. Deneysel tipografiyi, canlı renkleri ve basılı tasarımı dijital portföyüme bağlayan özel QR kodunu bir araya getiriyor.",
        tools: "Photoshop - Illustrator - Canva - Branding - QR Kod Entegrasyonu",
      },

      "graphic-02": {
        title: "ŞİİR KİTABI - YAYIN / MİZAMPAJ TASARIMI",
        description:
          "Kişisel şiirleri deneysel tipografi, görsel hikâye anlatımı ve editoryal tasarımla bir araya getiren bağımsız bir şiir kitabı projesi.",
        tools: "Grafik Tasarım - Marka Kimliği - Canva - Illustrator",
      },
      "graphic-03": {
        title: "KOFI. - TÜM GÖRSEL DETAYLARIYLA BİR MARKA KİMLİĞİ",
        description:
          "Kişisel şiirleri deneysel tipografi, görsel hikâye anlatımı ve editoryal tasarımla bir araya getiren bağımsız bir şiir kitabı projesi.",
        tools: "Grafik Tasarım - Marka Kimliği - Canva - Illustrator - Photoshop",
      },
    },
  },
};

const t = translations[language] || translations.EN;
const labels = t.labels;

function getProjectText(project) {
  return t.projects[project.id] || project;
}

function getImageDescription(project, index) {
  const description = project.imageDescriptions?.[index];

  if (typeof description === "string") {
    return description;
  }

  return (
    description?.[language] ||
    getProjectText(project).description
  );
}

  
  // Every project image becomes an independent carousel card.

  function getCategoryImages(category) {
    return category.projects.flatMap((project) =>
      getProjectMedia(project).map((media, mediaIndex) => ({
        ...media,
        mediaIndex,
        project,
      }))
    );
  }

  // Update carousel positions without triggering React renders.
  function updateCarouselRotation(categoryId, amount) {
    const nextRotation =
      (rotationRef.current[categoryId] || 0) + amount;

    rotationRef.current[categoryId] = nextRotation;

    const scene = carouselRefs.current[categoryId];
    if (!scene) return;

    
    const cards = scene.querySelectorAll(".work-carousel-card");
    const count = cards.length;

    if (!count) return;

    const step = 360 / count;
    const middle = (count - 1) / 2;

    const radius = Math.max(
      320,
      (250 * 0.88) /
        (2 * Math.sin(Math.PI / Math.max(count, 2)))
    );


    cards.forEach((card, index) => {
      const angle =
        (index - middle) * step + nextRotation;

      const radians = angle * Math.PI / 180;
      const depthOrder = Math.cos(radians);

      card.style.transform = `
        translate(-50%, -50%)
        rotateY(${angle}deg)
        translateZ(${radius}px)
      `;

      card.style.zIndex = Math.round(
        100 + depthOrder * 50
      );


      const video = card.querySelector("video");

      if (video) {
        const normalizedAngle =
          ((angle % 360) + 540) % 360 - 180;

        const shouldPlay =
          Math.abs(normalizedAngle) < 20 &&
          document.visibilityState === "visible" &&
          stage === "main" &&
          isActive;

        if (shouldPlay && video.paused) {
          video.play().catch(() => {});
        } else if (!shouldPlay && !video.paused) {
          video.pause();
        }
      }

    });
  }

  
  // Automatic carousel animation.
  useEffect(() => {
    if (stage !== "main" || !isActive) return;

    let animationFrame;
    let previousTime = null;

    const rotationSpeed = 360 / 100000;

    const animate = (currentTime) => {
      if (previousTime !== null) {
        const deltaTime = currentTime - previousTime;

        portfolio.forEach((category) => {
          updateCarouselRotation(
            category.id,
            rotationSpeed * deltaTime
          );
        });
      }

      previousTime = currentTime;
      animationFrame = requestAnimationFrame(animate);
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrame);

      Object.values(carouselRefs.current).forEach((scene) => {
        scene.querySelectorAll("video").forEach((video) => {
          video.pause();
        });
      });
    };
  }, [stage, isActive]);




  // Play preview videos only when they are visible.
  useEffect(() => {
    if (stage !== "preview") return;

    const videos = document.querySelectorAll(
      ".work-preview-grid video"
    );

    if (!videos.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const video = entry.target;

          if (entry.isIntersecting) {
            video.play().catch(() => {});
          } else {
            video.pause();
          }
        });
      },
      {
        threshold: 0.15,
        rootMargin: "100px",
      }
    );

    videos.forEach((video) => observer.observe(video));

    return () => {
      observer.disconnect();

      videos.forEach((video) => {
        video.pause();
      });
    };
  }, [stage, selectedProject]);


  // Keyboard support.
  useEffect(() => {
    const handleKey = (event) => {
      if (event.key === "Escape") {
        if (zoom) {
          setZoom(false);
        } else if (stage === "detail") {
          setStage("preview");
        } else if (stage === "preview") {
          closeProject();
        }
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, [stage, zoom]);

  function moveCarousel(categoryId, direction, count) {
    updateCarouselRotation(
      categoryId,
      direction * (360 / count)
    );
  }

  function startDrag(event) {
    if (event.button !== 0) return;

    dragRef.current = {
      active: true,
      startX: event.clientX,
      moved: false,
    };
  }

  function drag(event, categoryId) {
    if (!dragRef.current.active) return;

    const difference = event.clientX - dragRef.current.startX;

    if (Math.abs(difference) > 3) {
      dragRef.current.moved = true;
    }

    updateCarouselRotation(categoryId, difference * 0.45);

    dragRef.current.startX = event.clientX;
  }

  function endDrag() {
    if (!dragRef.current.active) return;

    dragRef.current.active = false;

    if (dragRef.current.moved) {
      setTimeout(() => {
        dragRef.current.moved = false;
      }, 120);
    }
  }

  function openProject(category) {
    if (dragRef.current.moved) return;

    setSelectedCategory(category);
    setSelectedProjectIndex(0);
    setSelectedProject(category.projects[0]);

    setActiveImage(0);
    setZoom(false);
    setStage("preview");
  }

  function moveProject(direction) {
    if (!selectedCategory) return;

    const total = selectedCategory.projects.length;

    if (total <= 1) return;

    const nextIndex =
        (selectedProjectIndex + direction + total) % total;

    setSelectedProjectIndex(nextIndex);
    setSelectedProject(selectedCategory.projects[nextIndex]);

    setActiveImage(0);
    setZoom(false);
  }

  function closeProject() {
    setStage("main");
    setSelectedProject(null);
    setSelectedCategory(null);
    setSelectedProjectIndex(0);
    setActiveImage(0);
    setZoom(false);
  }

  function goBack() {
    if (zoom) {
      setZoom(false);
    } else if (stage === "detail") {
      setStage("preview");
    } else if (stage === "preview") {
      closeProject();
    }
  }

  return (
    <div className="work-page-content">

      {/* MAIN PORTFOLIO */}

      <div className="work-main">

        <div className="work-heading">
          <span className="eyebrow">02 / {labels.eyebrowPortfolio}</span>
          <h1>{labels.main}</h1>
          <p>{labels.description}</p>
        </div>

        <div className="work-categories">

            {portfolio.map((category) => {
                const allImages = getCategoryImages(category);
                const images = allImages.slice(0, 8);
                const count = images.length;
                const totalItems = allImages.length;
                const totalProjects = category.projects.length;

            return (
              <section className="work-category" key={category.id}>

                <div className="work-category-heading">
                  <div>
                    <h2>{t.categories[category.id].title}</h2>
                    <p>{t.categories[category.id].subtitle}</p>
                  </div>

                  <span className="work-category-count">
                    {String(totalItems).padStart(2, "0")}{" "}
                    {isEN ? "ITEMS" : "ÖGE"}
                    {" - "}
                    {String(totalProjects).padStart(2, "0")}{" "}
                    {isEN ? "PROJECTS" : "PROJE"}
                  </span>
                </div>

                
                <div className="work-carousel-area">

                  <button
                    className="work-arrow work-arrow-left"
                    aria-label={labels.previous}
                    onClick={() => moveCarousel(category.id, 1, count)}
                  >
                     <ArrowIcon direction="left" />
                  </button>

                  <div
                    className="work-carousel"
                    onPointerDown={startDrag}
                    onPointerMove={(event) => drag(event, category.id)}
                    onPointerUp={endDrag}
                    onPointerCancel={endDrag}
                    onLostPointerCapture={endDrag}
                  >

                    <div
                      className="work-carousel-scene"
                      ref={(element) => {
                        if (element) {
                          carouselRefs.current[category.id] = element;
                        } else {
                          delete carouselRefs.current[category.id];
                        }
                      }}
                    >

                      {images.map((item, index) => {
                        const projectText = getProjectText(item.project);
                        const step = 360 / count;
                        const middle = (count - 1) / 2;

                        const radius = Math.max(
                          320,
                          (250 * 0.88) /
                            (2 * Math.sin(Math.PI / Math.max(count, 2)))
                        );

                        const currentRotation =
                          rotationRef.current[category.id] || 0;

                        const angle =
                          (index - middle) * step + currentRotation;

                        const radians = angle * Math.PI / 180;
                        const depthOrder = Math.cos(radians);

                        return (
                          <motion.div
                            className="work-carousel-card"
                            key={item.id}
                            style={{
                              transform: `
                                translate(-50%, -50%)
                                rotateY(${angle}deg)
                                translateZ(${radius}px)
                              `,
                              zIndex: Math.round(100 + depthOrder * 50),
                            }}
                            onClick={() => openProject(category)}
                          >

                            <div className="work-card-image">

                              {item.type === "video" ? (
                                <video
                                  src={item.src}
                                  poster={item.poster}
                                  muted
                                  loop
                                  playsInline
                                  preload="none"
                                />
                              ) : (
                                <img
                                  src={item.src}
                                  alt={`${projectText.title} ${item.mediaIndex + 1}`}
                                  loading="lazy"
                                  decoding="async"
                                  draggable="false"
                                />
                              )}

                              <div className="work-card-overlay">
                                <span>{projectText.title}</span>
                                <span>↗</span>
                              </div>

                            </div>

                          </motion.div>
                        );
                      })}

                    </div>
                  </div>

                  <button
                    className="work-arrow work-arrow-right"
                    aria-label={labels.next}
                    onClick={() => moveCarousel(category.id, -1, count)}
                  >
                     <ArrowIcon direction="right" />
                  </button>

                </div>


                <div className="work-carousel-footer">
                  <span>{labels.drag}</span>
                  <span><ArrowIcon direction="both" /></span>
                </div>

              </section>
            );
          })}

        </div>
      </div>

      {/* PROJECT OVERLAYS */}

      <AnimatePresence>

        {stage !== "main" && selectedProject && (

          <motion.div
            className={`work-overlay ${
              stage === "detail" ? "work-detail-overlay" : ""
            }`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            onClick={goBack}
          >

            {/* EXPANDED GALLERY */}

            {stage === "preview" && (
  <motion.div
    className="work-preview-screen"
    initial={{ y: "100%", opacity: 0 }}
    animate={{ y: 0, opacity: 1 }}
    exit={{ y: "100%", opacity: 0 }}
    transition={{
      duration: 0.8,
      ease: [0.76, 0, 0.24, 1],
    }}
    onClick={(event) => event.stopPropagation()}
  >

    {/* CLOSE */}
    <button
      className="work-close"
      onClick={closeProject}
      aria-label={labels.closeGallery}
    >
      ×
    </button>

        {/* PROJECT HEADING */}
    <div className="work-preview-heading">

      <span className="eyebrow">
        {isEN ? "PROJECT" : "PROJE"}{" "}
        {String(selectedProjectIndex + 1).padStart(2, "0")}
      </span>

      <h2>{getProjectText(selectedProject).title}</h2>

    </div>

    {/* PROJECT NAVIGATION */}
    {selectedCategory.projects.length > 1 && (
      <div
        className={`work-project-navigation ${
          selectedProjectIndex === 0 ? "is-first-project" : "has-previous"
        }`}
      >

        {selectedProjectIndex > 0 && (
          <button
            className="work-project-arrow"
            onClick={() => moveProject(-1)}
            aria-label={isEN ? "Previous project" : "Önceki proje"}
          >
             <ArrowIcon direction="left" />
            <span className="work-project-arrow-label">
              {isEN ? "PROJECT" : "PROJE"}{" "}
              {String(selectedProjectIndex).padStart(2, "0")}
            </span>
          </button>
        )}

        <button
          className="work-project-arrow"
          onClick={() => moveProject(1)}
          aria-label={isEN ? "Next project" : "Sonraki proje"}
        >
                     <ArrowIcon direction="right" />
          <span className="work-project-arrow-label">
            {isEN ? "PROJECT" : "PROJE"}{" "}
            {String(
              (selectedProjectIndex + 1) % selectedCategory.projects.length + 1
            ).padStart(2, "0")}
          </span>
        </button>

      </div>
    )}

    {/* PROJECT IMAGES */}
    <div className="work-preview-grid">

      {selectedProjectMedia.map((media, index) => (
        <motion.div
          className="work-preview-image"
          key={media.id}
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: index * 0.1,
            duration: 0.6,
          }}
        >
                 
            {media.type === "video" ? (
            <video
              src={media.src}
              poster={media.poster}
              muted
              loop
              playsInline
              preload="none"
            />
            ) : (
            <img
              src={media.src}
              alt={`${getProjectText(selectedProject).title} ${index + 1}`}
              loading="lazy"
              decoding="async"
            />
            )}

          <span>
            {String(index + 1).padStart(2, "0")}
          </span>

        </motion.div>
      ))}

    </div>

    {/* VIEW DETAILS */}
    <button
      className="work-detail-button"
      onClick={() => {
        setActiveImage(0);
        setZoom(false);
        setStage("detail");
      }}
    >
      {labels.details}
      <span><ArrowIcon direction="up"/></span>
    </button>

  </motion.div>
)}

            {/* PROJECT DETAILS */}

            {stage === "detail" && (

              <motion.div
                className="work-detail-screen"
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "100%", opacity: 0 }}
                transition={{
                  duration: 0.8,
                  ease: [0.76, 0, 0.24, 1],
                }}
                onClick={(event) => event.stopPropagation()}
              >

                <button
                  className="work-close"
                  onClick={() => setStage("preview")}
                  aria-label={labels.closeDetails}
                >
                  ×
                </button>

                <div className="work-detail-layout">
        
                    <div
                    className={`work-detail-image ${
                        zoom ? "is-zoomed" : ""
                    }`}
                    >
                    {selectedProjectMedia[activeImage].type === "video" ? (
                        <video
                        key={selectedProjectMedia[activeImage].src}
                        src={selectedProjectMedia[activeImage].src}
                        poster={selectedProjectMedia[activeImage].poster}
                        controls
                        autoPlay
                        playsInline
                        />
                    ) : (
                        <>
                        <img
                            src={selectedProjectMedia[activeImage].src}
                            alt={selectedProject.title}
                            onClick={() => setZoom(!zoom)}
                            draggable="false"
                        />

                        <span className="work-zoom-hint">
                            {zoom ? labels.zoomOut : labels.zoomIn}
                        </span>
                        </>
                    )}
                    </div>


                  <div className="work-detail-info">

                    <span className="eyebrow">02 / {labels.project}</span>
                        <h1>{getProjectText(selectedProject).title}</h1>
                        <p>
                            {getImageDescription(selectedProject, activeImage)}
                        </p>
                    <div className="work-detail-meta">
                      <div>
                        <span>{labels.year}</span>
                        <p>{selectedProject.year}</p>
                      </div>

                      <div>
                        <span>{labels.tools}</span>
                        <p>{getProjectText(selectedProject).tools}</p>
                      </div>
                    </div>

                    <div className="work-image-navigation">
                      <button
                        onClick={() =>
                          setActiveImage((previous) =>
                            (previous - 1 + selectedProjectMedia.length) %
                            selectedProjectMedia.length
                          )
                        }
                      >
                         <ArrowIcon direction="left" />
                      </button>

                      <span>
                        {String(activeImage + 1).padStart(2, "0")} /{" "}
                        {String(selectedProjectMedia.length).padStart(2, "0")}
                      </span>

                      <button
                        onClick={() =>
                          setActiveImage((previous) =>
                            (previous + 1) % selectedProjectMedia.length
                          )
                        }
                      >
                       <ArrowIcon direction="right" />
                      </button>
                    </div>

                  </div>

                </div>


              </motion.div>
            )}

          </motion.div>
        )}

        
      
      </AnimatePresence>

        {/* BACK HOME */}
        <div className="about-back-home">
            <button
                className="back-home-button"
                onClick={() => {
                setActivePage("home");
                }}
            >
                 <ArrowIcon direction="left" /> {labels.backHome}
            </button>
        </div>

    </div>
  );
}

export default WorkPage;
