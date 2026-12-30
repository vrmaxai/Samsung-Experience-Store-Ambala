"use client";

import { useState, useEffect, useRef, useCallback } from "react";

/* =====================================================================
   GALLERY (safe mode — ON by default)
   Photos ko /public/ folder me rakho: photo1.webp ... photo16.webp
   - Jo photos milengi wahi gallery me dikhengi
   - Ek bhi photo nahi hui to 5 "Insert your photo here" demo slides dikhengi
   ===================================================================== */
const GALLERY_MAX = 16;
const GALLERY_FOLDER = ""; // Empty means root of public folder
const GALLERY_EXT = "webp";
const PLACEHOLDER_COUNT = 5;

const GALLERY_CANDIDATES = Array.from(
  { length: GALLERY_MAX },
  (_, i) => `${GALLERY_FOLDER}/photo${i + 1}.${GALLERY_EXT}`
);

const RECENT_STORAGE_KEY = "samsung_smartcafe_ambala_verified_v3";

function probeImage(src) {
  return new Promise((resolve) => {
    try {
      const img = new window.Image();
      img.onload = () => resolve(src);
      img.onerror = () => resolve(null);
      img.src = src;
    } catch {
      resolve(null);
    }
  });
}

/* =====================================================================
   CLIENT CONFIG — Samsung SmartCafe / Samsung Experience Store Ambala Cantt
   Address: Shop No. 5499, Nicholson Road, opposite Bank of Maharashtra,
            Sadar Bazar, Ambala Cantt, Haryana 133001
   Place ID: ChIJfyd6BBe2DzkR9rFVIn8kQsI · 4.7★ (505+ Reviews) · 10 AM – 9 PM
   Strictly 4 Verified Product Categories + Top Best-Seller Positioning
   100% Synced with samsung-experience-store-ambala/app/api/reviews/route.js
   ===================================================================== */
const CLIENT_CONFIG = {
  clientId: "samsung_experience_store_ambala_01",
  businessName: "Samsung SmartCafe",
  subHeading: "Galaxy Phones · Wearables · Tabs & Books · Ambala’s #1 Store",
  tagline: "BEST-SELLING OFFICIAL SAMSUNG SMARTCAFE IN SADAR BAZAR, AMBALA CANTT",
  description:
    "4.7-star top-selling official Samsung SmartCafe (Samsung Experience Store – Excellent) at Shop No. 5499, Nicholson Road, opposite Bank of Maharashtra, Sadar Bazar, Ambala Cantt, Haryana 133001 (open daily 10 AM – 9 PM), exclusively selling genuine Samsung Galaxy Smartphones (Galaxy S26 & S series, Galaxy Z Fold/Flip, Galaxy A series with live demo units), Wearables & Audio (Galaxy Watch Ultra, Watch8/9, Watch7, Galaxy Buds4 / Buds4 Pro, Galaxy Ring), Tablets & Galaxy Books (Galaxy Tab S & Tab A, Galaxy Book4 & Book6 laptops), and Original Mobile Accessories (chargers, cables, cases, covers, screen protectors).",
  city: "Sadar Bazar, Ambala Cantt, Haryana",
  fullAddress:
    "Shop No. 5499, Nicholson Road, opposite Bank of Maharashtra, Sadar Bazar, Ambala Cantt, Haryana 133001",
  streetAddress:
    "Shop No. 5499, Nicholson Road, opposite Bank of Maharashtra, Sadar Bazar",
  locality: "Ambala Cantt",
  region: "Haryana",
  postalCode: "133001",
  country: "India",
  hours: "Mon–Sun: 10:00 AM – 9:00 PM",
  phone: "+918879810750",
  cleanPhone: "918879810750",
  logoUrl: "/logo.png", // /public/logo.png (na ho to SC monogram dikhega)
  logoInitials: "SC",
  googleReviewUrl:
    "https://search.google.com/local/writereview?placeid=ChIJfyd6BBe2DzkR9rFVIn8kQsI",
  mapsDirectionUrl:
    "https://www.google.com/maps/dir/?api=1&destination=Samsung+Experience+Store+Shop+No+5499+Nicholson+Road+opposite+Bank+of+Maharashtra+Sadar+Bazar+Ambala+Cantt+Haryana+133001&destination_place_id=ChIJfyd6BBe2DzkR9rFVIn8kQsI",
  // 8 Quick Actions (4 upar: Call, WhatsApp, Save Contact, Directions | niche active Website & Google Page)
  instagramUrl: "https://www.instagram.com/excellentcafe_ambalacantt?avpt=MXVseGE4cnUyNjhqeg==",
  facebookUrl: "",
  websiteUrl:
    "https://www.samsungexclusivestores.in/samsung-experience-store-ambala-cantt-mobile-phone-shop-ambala-cantt-ambala-79004/Home",
  googlePageUrl:
    "https://www.google.com/maps/search/?api=1&query=Samsung+Experience+Store+Ambala+Cantt&query_place_id=ChIJfyd6BBe2DzkR9rFVIn8kQsI",
  agencyName: "VR Max AI",
  agencyWhatsapp: "918700660097",
  agencyPhoneDisplay: "+91 87006 60097",
  customInstruction:
    "You are an authentic Samsung customer in Ambala Cantt writing an unscripted Google Maps review for Samsung SmartCafe (Samsung Experience Store – Excellent) at Shop No. 5499, Nicholson Road, opposite Bank of Maharashtra, Sadar Bazar, Ambala Cantt — the area's #1 best-selling official Samsung showroom. Exclusively cover ONLY their 4 verified product families: (1) Galaxy Smartphones (Galaxy S26 & S series, Galaxy Z Fold/Flip, Galaxy A series with live demo units), (2) Wearables & Audio (Galaxy Watch Ultra, Watch8/9, Watch7, Galaxy Buds4 / Buds4 Pro, Galaxy Ring), (3) Tablets & Galaxy Books (Galaxy Tab S & Tab A, Galaxy Book4 & Book6 laptops), and (4) Original Mobile Accessories (chargers, cables, cases, covers, screen protectors). NEVER mention TVs, home appliances, repairs or competitor brands. Strictly 20 to 50 words max.",
  // NOTE: Saare 13 chip labels samsung-experience-store-ambala/app/api/reviews/route.js ke CHIPS se 100% exact synced hain (staggered balanced rows)
  chips: [
    {
      label: "All",
      context:
        "overall best-selling Samsung SmartCafe showroom experience in Sadar Bazar Ambala Cantt across Galaxy smartphones, wearables, tablets, Galaxy Books and original accessories",
    },
    {
      label: "Galaxy S26 & S Series",
      context:
        "flagship Samsung Galaxy S series smartphones (including the latest Galaxy S26 series) with live demo units",
    },
    {
      label: "Z Fold & Flip",
      context:
        "foldable Samsung Galaxy Z Fold and Galaxy Z Flip smartphones with live demo units",
    },
    {
      label: "Live Demo",
      context:
        "hands-on live demo units across Galaxy smartphones, wearables, tablets and Galaxy Books",
    },
    {
      label: "Galaxy A Series",
      context:
        "mid-range Samsung Galaxy A series smartphones with bright displays and live demo units",
    },
    {
      label: "Watch & Ring",
      context:
        "Samsung smartwatches (Galaxy Watch Ultra, Watch8/9, Watch7) and Galaxy Ring",
    },
    {
      label: "Galaxy Buds4",
      context:
        "Samsung wireless earbuds (Galaxy Buds4 and Galaxy Buds4 Pro) with crisp audio and ANC",
    },
    {
      label: "Galaxy Tab S & A",
      context:
        "Samsung Galaxy Tab S and Tab A series tablets for work, study and entertainment",
    },
    {
      label: "Galaxy Book4 & 6",
      context:
        "Samsung Galaxy Book4 and Galaxy Book6 series laptops with sleek lightweight builds",
    },
    {
      label: "Staff & Setup",
      context:
        "trained polite staff, sealed-box warranty, free data transfer and quick device setup",
    },
    {
      label: "Original Accessories",
      context:
        "original Samsung chargers, cables, cases, covers and screen protectors",
    },
    {
      label: "EMI & Exchange",
      context:
        "easy EMI options and transparent old-device exchange offers",
    },
    {
      label: "Best Seller Ambala",
      context:
        "top-selling, most trusted official Samsung showroom in Sadar Bazar / Ambala Cantt on Nicholson Road",
    },
  ],
};

const MAP_EMBED_URL = `https://maps.google.com/maps?q=${encodeURIComponent(
  "Samsung Experience Store, Shop No 5499, Nicholson Road, opposite Bank of Maharashtra, Sadar Bazar, Ambala Cantt, Haryana 133001"
)}&t=&z=16&ie=UTF8&iwloc=B&output=embed`;

const AGENCY_WA_LINK = `https://wa.me/${
  CLIENT_CONFIG.agencyWhatsapp
}?text=${encodeURIComponent(
  "Hi VR Max AI, I want to get a QR review system for my business."
)}`;

/* =====================================================================
   TYPEWRITER HOOK
   ===================================================================== */
function useTypewriter(fullText, totalMs = 2300) {
  const [displayText, setDisplayText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!fullText) {
      setDisplayText("");
      setIsTyping(false);
      return;
    }

    setDisplayText("");
    setIsTyping(true);

    const COMMA_PAUSE = 90;
    const commas = (fullText.match(/,/g) || []).length;
    const base = Math.min(
      26,
      Math.max(10, (totalMs - commas * COMMA_PAUSE) / fullText.length)
    );

    const times = [];
    let t = 0;

    for (let i = 0; i < fullText.length; i++) {
      t += base;
      times.push(t);
      if (fullText[i] === ",") t += COMMA_PAUSE;
    }

    const start = performance.now();
    let raf;

    const tick = (now) => {
      const elapsed = now - start;
      let n = 0;

      while (n < times.length && times[n] <= elapsed) n++;

      setDisplayText(fullText.slice(0, n));

      if (n >= fullText.length) {
        setIsTyping(false);
      } else {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(raf);
  }, [fullText, totalMs]);

  return { displayText, isTyping };
}

/* =====================================================================
   CLIPBOARD HELPER
   ===================================================================== */
async function copyToClipboard(text) {
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }

  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, text.length);

    const ok = document.execCommand("copy");
    ta.remove();

    return ok;
  } catch {
    return false;
  }
}

/* =====================================================================
   FLAGSHIP SHOWROOM WELCOME CHIME (Web Audio API)
   Crisp Galaxy-inspired harmonic chord (C5 -> E5 -> G5 -> C6)
   ===================================================================== */
function playGalaxyShowroomChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return false;

    const ctx = new AudioCtx();
    if (ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.setValueAtTime(0.4, now);
    master.connect(ctx.destination);

    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      const startAt = now + idx * 0.08;
      osc.type = idx === 3 ? "triangle" : "sine";
      osc.frequency.setValueAtTime(freq, startAt);

      gain.gain.setValueAtTime(0.001, startAt);
      gain.gain.linearRampToValueAtTime(0.15, startAt + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.001, startAt + 0.52);

      osc.connect(gain);
      gain.connect(master);
      osc.start(startAt);
      osc.stop(startAt + 0.56);
    });

    const played = ctx.state === "running";
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 800);
    return played;
  } catch {
    return false;
  }
}

export default function SamsungExperienceStoreAmbalaPage() {
  const [mounted, setMounted] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const [introPowered, setIntroPowered] = useState(false);
  const [introFading, setIntroFading] = useState(false);
  const soundPlayedRef = useRef(false);

  const [selectedLabels, setSelectedLabels] = useState(["All"]);
  const firstRunRef = useRef(true);
  const [language, setLanguage] = useState("ENGLISH");
  const [reviewDraft, setReviewDraft] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [logoFailed, setLogoFailed] = useState(false);
  const logoBase64Ref = useRef("");

  // Gallery state
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [galleryPhotos, setGalleryPhotos] = useState([]);
  const galleryTouchStartXRef = useRef(0);

  const isDemoGallery = galleryPhotos.length === 0;
  const slideCount = isDemoGallery ? PLACEHOLDER_COUNT : galleryPhotos.length;

  const abortControllerRef = useRef(null);
  const requestIdRef = useRef(0);
  const recentLengthsRef = useRef([]);

  const { displayText, isTyping } = useTypewriter(reviewDraft);

  // Restore last 15 review history entries from localStorage so openings/topics never repeat
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(RECENT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          recentLengthsRef.current = parsed.slice(-15);
        }
      }
    } catch {
      // Ignore storage read errors
    }

    setMounted(true);

    // Preload /logo.png as compact base64 JPEG so Save Contact includes the showroom logo photo
    try {
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        try {
          const size = 240;
          const canvas = document.createElement("canvas");
          canvas.width = size;
          canvas.height = size;
          const ctx = canvas.getContext("2d");
          if (!ctx) return;
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, size, size);
          ctx.drawImage(img, 0, 0, size, size);
          const dataUrl = canvas.toDataURL("image/jpeg", 0.82);
          const rawBase64 = dataUrl.split(",")[1] || "";
          if (rawBase64) logoBase64Ref.current = rawBase64;
        } catch {
          // Ignore canvas errors
        }
      };
      img.src = CLIENT_CONFIG.logoUrl;
    } catch {
      // Ignore logo preload errors
    }

    return () => {
      requestIdRef.current++;
      abortControllerRef.current?.abort();
    };
  }, []);

  // Opening-only 2.1-Second 3D Flagship Galaxy Showcase Intro
  useEffect(() => {
    if (!mounted) return;

    const triggerSoundOnce = () => {
      if (soundPlayedRef.current) return;
      const ok = playGalaxyShowroomChime();
      if (ok) soundPlayedRef.current = true;
    };

    const powerTimer = window.setTimeout(() => {
      setIntroPowered(true);
      triggerSoundOnce();
    }, 240);

    const fadeTimer = window.setTimeout(() => {
      setIntroFading(true);
    }, 1780);

    const hideTimer = window.setTimeout(() => {
      setShowIntro(false);
    }, 2180);

    const onFirstTouch = () => {
      if (!soundPlayedRef.current) {
        playGalaxyShowroomChime();
        soundPlayedRef.current = true;
      }
      window.removeEventListener("pointerdown", onFirstTouch);
    };
    window.addEventListener("pointerdown", onFirstTouch, { passive: true });

    return () => {
      window.clearTimeout(powerTimer);
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
      window.removeEventListener("pointerdown", onFirstTouch);
    };
  }, [mounted]);

  // Check which gallery photos actually exist in /public
  useEffect(() => {
    if (!mounted) return;

    let cancelled = false;

    Promise.all(GALLERY_CANDIDATES.map(probeImage)).then((results) => {
      if (cancelled) return;
      setGalleryPhotos(results.filter(Boolean));
      setGalleryIndex(0);
    });

    return () => {
      cancelled = true;
    };
  }, [mounted]);

  // Gallery automatic sliding - every 3 seconds
  useEffect(() => {
    if (!mounted || slideCount < 2) return;

    const galleryTimer = window.setInterval(() => {
      setGalleryIndex((current) => (current + 1) % slideCount);
    }, 3000);

    return () => window.clearInterval(galleryTimer);
  }, [mounted, slideCount]);

  function handleGalleryTouchStart(event) {
    galleryTouchStartXRef.current = event.changedTouches[0].clientX;
  }

  function handleGalleryTouchEnd(event) {
    const touchEndX = event.changedTouches[0].clientX;
    const difference = galleryTouchStartXRef.current - touchEndX;

    if (Math.abs(difference) < 45) return;

    if (difference > 0) {
      setGalleryIndex((current) => (current + 1) % slideCount);
    } else {
      setGalleryIndex((current) => (current - 1 + slideCount) % slideCount);
    }
  }

  function handleGalleryPrevious() {
    setGalleryIndex((current) => (current - 1 + slideCount) % slideCount);
  }

  function handleGalleryNext() {
    setGalleryIndex((current) => (current + 1) % slideCount);
  }

  const generateAIReview = useCallback(async (labels, lang) => {
    abortControllerRef.current?.abort();

    const controller = new AbortController();
    abortControllerRef.current = controller;

    const requestId = ++requestIdRef.current;

    setLoading(true);
    setCopied(false);
    setError("");
    setNotice("");
    setReviewDraft("");

    try {
      const effectiveFocus = labels.join(" + ");

      const res = await fetch("/api/reviews", {
        method: "POST",
        signal: controller.signal,
        headers: { "Content-Type": "application/json" },
        cache: "no-store",
        body: JSON.stringify({
          businessName: `${CLIENT_CONFIG.businessName} Ambala Cantt`,
          category: CLIENT_CONFIG.tagline,
          description: CLIENT_CONFIG.description,
          city: CLIENT_CONFIG.city,
          selectedService: effectiveFocus,
          selectedChips: labels,
          customInstruction: CLIENT_CONFIG.customInstruction,
          language: lang,
          nonce: Math.random().toString(36).substring(2, 12),
          timestamp: Date.now(),
          randomSeed: Math.floor(Math.random() * 100000),
          recentLengths: recentLengthsRef.current,
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(
          data.error || `Draft generation failed (${res.status}).`
        );
      }

      if (!data.review?.trim()) {
        throw new Error("The API returned an empty draft.");
      }

      if (requestId !== requestIdRef.current) return;

      if (data.meta) {
        const updatedRecent = [...recentLengthsRef.current, data.meta].slice(
          -15
        );
        recentLengthsRef.current = updatedRecent;
        try {
          window.localStorage.setItem(
            RECENT_STORAGE_KEY,
            JSON.stringify(updatedRecent)
          );
        } catch {
          // Ignore storage write errors
        }
      }

      setReviewDraft(data.review.trim());
    } catch (err) {
      if (err.name === "AbortError") return;

      if (requestId === requestIdRef.current) {
        // Real error dikhao — kabhi silent repetitive hardcoded review print mat karo
        setError(
          err.message || "Unable to generate a review draft. Please tap Rewrite."
        );
      }
    } finally {
      if (requestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    if (!mounted) return;

    const delay = firstRunRef.current ? 0 : 350;
    firstRunRef.current = false;

    const t = setTimeout(
      () => generateAIReview(selectedLabels, language),
      delay
    );

    return () => {
      clearTimeout(t);
      abortControllerRef.current?.abort();
    };
  }, [mounted, selectedLabels, language, generateAIReview]);

  // Single-Keyword Selection Only
  function handleChipChange(chipObj) {
    if (selectedLabels.length === 1 && selectedLabels[0] === chipObj.label) {
      generateAIReview([chipObj.label], language);
      return;
    }

    setSelectedLabels([chipObj.label]);
  }

  function handleLanguageChange(lang) {
    if (lang === language) {
      generateAIReview(selectedLabels, lang);
      return;
    }

    setLanguage(lang);
  }

  async function handleCopyAndRedirect() {
    if (!reviewDraft || loading || isTyping) return;

    const ok = await copyToClipboard(reviewDraft);

    if (!ok) {
      setError(
        "Could not copy the draft. Please select and copy it manually."
      );
      return;
    }

    setCopied(true);

    if (!CLIENT_CONFIG.googleReviewUrl) {
      setNotice("Review copied. Google review link is not set yet.");
      setTimeout(() => setCopied(false), 2000);
      return;
    }

    setTimeout(() => {
      window.location.href = CLIENT_CONFIG.googleReviewUrl;
    }, 550);
  }

  function handleSaveContact() {
    if (!CLIENT_CONFIG.phone?.trim()) return;
    try {
      const esc = (val) =>
        String(val || "")
          .replace(/\\/g, "\\\\")
          .replace(/\r?\n/g, "\\n")
          .replace(/;/g, "\\;")
          .replace(/,/g, "\\,");

      const whatsappUrl = CLIENT_CONFIG.cleanPhone?.trim()
        ? `https://wa.me/${CLIENT_CONFIG.cleanPhone.trim()}`
        : "";

      const productsList =
        "Galaxy Smartphones (Galaxy Z Fold/Flip, Galaxy S26 & S Series, Galaxy A Series with Live Demo Units), Wearables & Audio (Galaxy Watch Ultra, Watch8/9, Watch7, Galaxy Buds4 / Buds4 Pro, Galaxy Ring), Tablets & Galaxy Books (Galaxy Tab S & Tab A, Galaxy Book4 & Book6 Laptops), Original Mobile Accessories (Chargers, Cables, Cases, Covers & Screen Protectors)";

      const servicesList =
        "Live In-Store Demo Units, 100% Genuine Sealed Stock & Official Warranty, Easy EMI & Exchange Offers, Free Data Transfer & Setup";

      const noteLines = [
        "Samsung SmartCafe — Ambala Cantt's #1 Best-Selling Official Samsung Store",
        `Timings: ${CLIENT_CONFIG.hours}`,
        `Address: ${CLIENT_CONFIG.fullAddress}`,
        `Verified Samsung Lineup: ${productsList}`,
        `Store Perks: ${servicesList}`,
        whatsappUrl ? `WhatsApp: ${whatsappUrl}` : "",
        CLIENT_CONFIG.websiteUrl ? `Website: ${CLIENT_CONFIG.websiteUrl}` : "",
        CLIENT_CONFIG.googlePageUrl
          ? `Google Maps: ${CLIENT_CONFIG.googlePageUrl}`
          : "",
        CLIENT_CONFIG.mapsDirectionUrl
          ? `Directions: ${CLIENT_CONFIG.mapsDirectionUrl}`
          : "",
        CLIENT_CONFIG.googleReviewUrl
          ? `Review Us: ${CLIENT_CONFIG.googleReviewUrl}`
          : "",
      ]
        .filter(Boolean)
        .join("\n");

      const lines = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        `N:;${esc("Samsung SmartCafe")};Ambala Cantt;;`,
        `FN:${esc("Samsung SmartCafe (Ambala Cantt)")}`,
        `ORG:${esc("Samsung Experience Store — Excellent")};${esc("Sadar Bazar, Ambala Cantt")}`,
        `TITLE:${esc("Official Samsung Exclusive Store (Galaxy Phones, Wearables, Tabs & Books)")}`,
        `TEL;TYPE=CELL,VOICE,PREF:${CLIENT_CONFIG.phone.trim()}`,
        `TEL;TYPE=WORK,VOICE:${CLIENT_CONFIG.phone.trim()}`,
        `ADR;TYPE=WORK:;;${esc(CLIENT_CONFIG.streetAddress)};${esc(
          CLIENT_CONFIG.locality
        )};${esc(CLIENT_CONFIG.region)};${esc(CLIENT_CONFIG.postalCode)};${esc(
          CLIENT_CONFIG.country
        )}`,
        `LABEL;TYPE=WORK:${esc(CLIENT_CONFIG.fullAddress)}`,
      ];

      if (CLIENT_CONFIG.websiteUrl?.trim()) {
        lines.push(`URL;TYPE=WORK:${CLIENT_CONFIG.websiteUrl.trim()}`);
      }

      let itemIdx = 1;
      const pushLabeledUrl = (url, label) => {
        if (!url?.trim()) return;
        lines.push(`item${itemIdx}.URL:${url.trim()}`);
        lines.push(`item${itemIdx}.X-ABLabel:${esc(label)}`);
        itemIdx++;
      };

      pushLabeledUrl(whatsappUrl, "WhatsApp");
      pushLabeledUrl(CLIENT_CONFIG.googlePageUrl, "Google Maps");
      pushLabeledUrl(CLIENT_CONFIG.mapsDirectionUrl, "Get Directions");
      pushLabeledUrl(CLIENT_CONFIG.googleReviewUrl, "Write a Google Review");

      if (logoBase64Ref.current) {
        lines.push(`PHOTO;ENCODING=b;TYPE=JPEG:${logoBase64Ref.current}`);
      }

      lines.push(
        "CATEGORIES:Samsung SmartCafe,Samsung Experience Store,Galaxy Smartphones,Wearables,Tablets,Galaxy Books,Mobile Accessories,Ambala Cantt"
      );
      lines.push(`NOTE:${esc(noteLines)}`);
      lines.push("END:VCARD");

      const vcard = lines.join("\r\n");

      const blob = new Blob([vcard], {
        type: "text/vcard;charset=utf-8;",
      });

      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");

      link.href = url;
      link.download = "Samsung_SmartCafe_Ambala_Cantt.vcf";

      document.body.appendChild(link);
      link.click();
      link.remove();

      URL.revokeObjectURL(url);
    } catch {
      setError("Could not download contact card.");
    }
  }

  // Matches the dark Royal Maroon intro backdrop before hydration so there is ZERO white flash
  if (!mounted) {
    return (
      <div
        style={{
          minHeight: "100vh",
          background:
            "radial-gradient(circle at 50% 42%, #470d1a 0%, #2a060f 58%, #150207 100%)",
        }}
      />
    );
  }

  return (
    <main className="soft-luxury-viewport">
      {/* =========================================
          OPENING-ONLY 2.1-SECOND TRUE 3D FLAGSHIP GALAXY INTRO
          3D Perspective Stage + Expanding Halos + 3D Galaxy S Ultra & Unfolding Z Fold
          ========================================= */}
      {showIntro && (
        <div
          className={`galaxy-intro-overlay ${introPowered ? "powered" : ""} ${
            introFading ? "fading" : ""
          }`}
          onClick={() => {
            setIntroPowered(true);
            playGalaxyShowroomChime();
            soundPlayedRef.current = true;
          }}
          role="presentation"
        >
          <div className="galaxy-intro-glow" aria-hidden="true"></div>

          <div className="galaxy-intro-card">
            <div className="galaxy-3d-stage" aria-hidden="true">
              <span className="galaxy-halo ring-1"></span>
              <span className="galaxy-halo ring-2"></span>

              {/* 3D Isometric Flagship Galaxy S + Galaxy Z Fold Showcase */}
              <div className="galaxy-3d-model">
                <svg viewBox="0 0 264 188" width="246" height="174" fill="none">
                  <defs>
                    <linearGradient
                      id="flagshipGold3d"
                      x1="34"
                      y1="14"
                      x2="230"
                      y2="170"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#fff9e8" />
                      <stop offset="46%" stopColor="#dfc080" />
                      <stop offset="100%" stopColor="#8f6a29" />
                    </linearGradient>
                    <linearGradient
                      id="galaxyChassis3d"
                      x1="72"
                      y1="22"
                      x2="176"
                      y2="156"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#94243a" />
                      <stop offset="52%" stopColor="#5c1120" />
                      <stop offset="100%" stopColor="#26040b" />
                    </linearGradient>
                    <linearGradient
                      id="galaxySideEdge"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop offset="0%" stopColor="#f5dfb0" />
                      <stop offset="50%" stopColor="#b8904a" />
                      <stop offset="100%" stopColor="#694d1c" />
                    </linearGradient>
                    <linearGradient
                      id="galaxyScreenSheen"
                      x1="82"
                      y1="30"
                      x2="162"
                      y2="146"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#ffffff" stopOpacity="0.32" />
                      <stop offset="42%" stopColor="#ecd4a2" stopOpacity="0.1" />
                      <stop offset="100%" stopColor="transparent" />
                    </linearGradient>
                    <linearGradient
                      id="foldWingGrad"
                      x1="148"
                      y1="44"
                      x2="220"
                      y2="142"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#751a2c" />
                      <stop offset="100%" stopColor="#2b060e" />
                    </linearGradient>
                  </defs>

                  {/* Deep 3D Ground Reflection Shadow */}
                  <ellipse
                    cx="132"
                    cy="170"
                    rx="96"
                    ry="10"
                    fill="#0d0104"
                    opacity="0.72"
                  />
                  <ellipse
                    cx="132"
                    cy="168"
                    rx="72"
                    ry="5"
                    fill="#d4b476"
                    opacity="0.18"
                  />

                  {/* Back 3D Unfolding Galaxy Z Fold Wing */}
                  <g className="galaxy-fold-float">
                    <path
                      d="M150 42L204 54C211 55.5 215 61 215 68V134C215 140.5 210 145 203.5 144L150 134V42Z"
                      fill="url(#foldWingGrad)"
                      stroke="url(#flagshipGold3d)"
                      strokeWidth="2.2"
                    />
                    <path
                      d="M158 53L198 62C202 63 205 66.5 205 71V128C205 132 202 135 198 134.5L158 126V53Z"
                      fill="#1a0308"
                      stroke="#e5c88c"
                      strokeWidth="0.9"
                      opacity="0.9"
                    />
                    <path
                      d="M158 53L198 62C202 63 205 66.5 205 71V128L158 126V53Z"
                      fill="url(#galaxyScreenSheen)"
                    />
                    {/* Gold Hinge Spine */}
                    <rect
                      x="146"
                      y="40"
                      width="6.5"
                      height="96"
                      rx="3"
                      fill="url(#galaxySideEdge)"
                    />
                  </g>

                  {/* Front 3D Extruded Galaxy S Ultra Flagship */}
                  <g className="galaxy-s-float">
                    {/* 3D Metallic Side Thickness Bevel */}
                    <rect
                      x="58"
                      y="24"
                      width="88"
                      height="136"
                      rx="16"
                      fill="url(#galaxySideEdge)"
                    />
                    {/* Main Phone Chassis */}
                    <rect
                      x="64"
                      y="22"
                      width="86"
                      height="136"
                      rx="16"
                      fill="url(#galaxyChassis3d)"
                      stroke="url(#flagshipGold3d)"
                      strokeWidth="2.4"
                    />
                    {/* Glossy Inner Display Glass */}
                    <rect
                      x="72"
                      y="32"
                      width="70"
                      height="116"
                      rx="10"
                      fill="#170308"
                      stroke="#dfc080"
                      strokeWidth="1"
                    />
                    <rect
                      x="72"
                      y="32"
                      width="70"
                      height="116"
                      rx="10"
                      fill="url(#galaxyScreenSheen)"
                    />
                    {/* Punch-Hole Front Camera */}
                    <circle cx="107" cy="40" r="2.6" fill="#e5c88c" />

                    {/* Signature Multi-Ring Flagship Camera Accent (Left Float) */}
                    <circle
                      cx="44"
                      cy="64"
                      r="9.5"
                      fill="#21040a"
                      stroke="url(#flagshipGold3d)"
                      strokeWidth="2"
                    />
                    <circle cx="44" cy="64" r="4.2" fill="#4f101e" stroke="#f5dfb0" strokeWidth="0.9" />
                    <circle
                      cx="44"
                      cy="88"
                      r="9.5"
                      fill="#21040a"
                      stroke="url(#flagshipGold3d)"
                      strokeWidth="2"
                    />
                    <circle cx="44" cy="88" r="4.2" fill="#4f101e" stroke="#f5dfb0" strokeWidth="0.9" />
                    <circle
                      cx="44"
                      cy="112"
                      r="9.5"
                      fill="#21040a"
                      stroke="url(#flagshipGold3d)"
                      strokeWidth="2"
                    />
                    <circle cx="44" cy="112" r="4.2" fill="#4f101e" stroke="#f5dfb0" strokeWidth="0.9" />

                    {/* Center Galaxy AI 4-Point Star Emblem on Screen */}
                    <path
                      className="galaxy-ai-star"
                      d="M107 68L111.5 82.5L126 87L111.5 91.5L107 106L102.5 91.5L88 87L102.5 82.5L107 68Z"
                      fill="url(#flagshipGold3d)"
                    />
                    <path
                      d="M123 64L124.8 69.2L130 71L124.8 72.8L123 78L121.2 72.8L116 71L121.2 69.2L123 64Z"
                      fill="#fff6dc"
                    />
                    {/* Home Gesture Bar */}
                    <rect
                      x="92"
                      y="140"
                      width="30"
                      height="3"
                      rx="1.5"
                      fill="#f0d9a8"
                      opacity="0.82"
                    />
                  </g>

                  {/* Floating 3D Sparkles */}
                  <path
                    className="galaxy-sparkle"
                    d="M226 36L228.5 42.5L235 45L228.5 47.5L226 54L223.5 47.5L217 45L223.5 42.5L226 36Z"
                    fill="#fff5db"
                  />
                  <path
                    className="galaxy-sparkle sp-2"
                    d="M36 32L37.8 36.6L42.4 38.4L37.8 40.2L36 44.8L34.2 40.2L29.6 38.4L34.2 36.6L36 32Z"
                    fill="#dfc080"
                  />
                </svg>
              </div>
            </div>

            <div className="galaxy-intro-meta">
              <p className="galaxy-intro-brand">{CLIENT_CONFIG.businessName}</p>
              <div className="galaxy-intro-pill">
                <span className="galaxy-pill-dot"></span>
                <span>OFFICIAL SMARTCAFE • AMBALA CANTT</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* =========================================
          DIMENSIONAL PORCELAIN-IVORY & BRUSHED CHAMPAGNE BACKGROUND
          ========================================= */}
      <div className="bg-ambient-layer" aria-hidden="true">
        <span className="bg-silk-sheen"></span>
        <span className="bg-orb bg-orb-gold"></span>
        <span className="bg-orb bg-orb-maroon"></span>
        <span className="bg-orb bg-orb-blush"></span>

        <svg className="bg-rosette bg-rosette-top" viewBox="0 0 200 200" fill="none">
          <circle
            cx="100"
            cy="100"
            r="84"
            stroke="#b8904a"
            strokeWidth="1.15"
            strokeDasharray="8 10"
          />
          <circle cx="100" cy="100" r="58" stroke="#631424" strokeWidth="0.95" />
          <circle
            cx="100"
            cy="100"
            r="32"
            stroke="#b8904a"
            strokeWidth="1"
            strokeDasharray="4 7"
          />
        </svg>

        <svg className="bg-rosette bg-rosette-bottom" viewBox="0 0 220 220" fill="none">
          <circle
            cx="110"
            cy="110"
            r="92"
            stroke="#631424"
            strokeWidth="1"
            strokeDasharray="10 12"
          />
          <circle cx="110" cy="110" r="64" stroke="#b8904a" strokeWidth="1.1" />
        </svg>

        <span className="bg-mote mote-1"></span>
        <span className="bg-mote mote-2"></span>
        <span className="bg-mote mote-3"></span>
        <span className="bg-mote mote-4"></span>
      </div>

      <div className="main-content-flow">
        {/* Logo — Exact Original Compact Layout */}
        <div className="brand-medallion-badge">
          <div
            className="logo-circle-container"
            role="img"
            aria-label={`${CLIENT_CONFIG.businessName} logo`}
          >
            {!logoFailed ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={CLIENT_CONFIG.logoUrl}
                alt=""
                className="logo-img"
                onError={() => setLogoFailed(true)}
                draggable={false}
              />
            ) : (
              <span className="logo-monogram">
                {CLIENT_CONFIG.logoInitials}
              </span>
            )}
          </div>

          <h1 className="brand-main-title">{CLIENT_CONFIG.businessName}</h1>
        </div>

        <p className="brand-serif-subtitle">{CLIENT_CONFIG.subHeading}</p>

        {/* Minimal Smartphone Crest Divider */}
        <div className="royal-shahi-divider">
          <span className="divider-line"></span>
          <span className="divider-crest" aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="6" y="2" width="12" height="20" rx="2.5" />
              <line x1="11" y1="18" x2="13" y2="18" />
            </svg>
          </span>
          <span className="divider-line"></span>
        </div>

        <div className="stars-cluster" aria-hidden="true">
          <span>★</span>
          <span>★</span>
          <span>★</span>
          <span>★</span>
          <span>★</span>
        </div>

        {/* Exact Original Compact Filter Chips Pattern (Enhanced Luxury Finish) */}
        <div className="floating-pills-cloud">
          {CLIENT_CONFIG.chips.map((chip) => {
            const active = selectedLabels.includes(chip.label);

            return (
              <button
                key={chip.label}
                type="button"
                onClick={() => handleChipChange(chip)}
                aria-pressed={active}
                className={`embossed-pill ${active ? "active" : ""}`}
              >
                {active && (
                  <span className="pill-check" aria-hidden="true">
                    ✓
                  </span>
                )}
                <span>{chip.label}</span>
              </button>
            );
          })}
        </div>

        {/* Language Selector */}
        <div className="capsule-lang-dock">
          {["ENGLISH", "HINGLISH"].map((lang) => {
            const active = language === lang;

            return (
              <button
                key={lang}
                type="button"
                onClick={() => handleLanguageChange(lang)}
                aria-pressed={active}
                className={`capsule-lang-btn ${active ? "active" : ""}`}
              >
                {lang === "HINGLISH" ? "HINDI" : lang}
              </button>
            );
          })}
        </div>

        {/* Review Box with Animated Waiting Loader */}
        <div className="signature-review-box">
          <div className="box-top-ribbon">
            <div className="label-badge">
              <span className="dot-ping"></span>
              YOUR REVIEW
            </div>

            <button
              type="button"
              disabled={loading || isTyping}
              onClick={() => generateAIReview(selectedLabels, language)}
              className="top-rewrite-btn"
            >
              <span>Rewrite</span>
            </button>
          </div>

          <div className="review-display-zone">
            {loading ? (
              <div className="ai-loader-stage" role="status" aria-live="polite">
                <div className="ai-loader-lines" aria-hidden="true">
                  <span className="ai-skel-line line-1"></span>
                  <span className="ai-skel-line line-2"></span>
                  <span className="ai-skel-line line-3"></span>
                  <span className="ai-writing-nib">
                    <svg
                      viewBox="0 0 24 24"
                      width="17"
                      height="17"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 19l7-7 3 3-7 7-3-3z" />
                      <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                      <path d="M2 2l7.586 7.586" />
                      <circle
                        cx="11"
                        cy="11"
                        r="1.5"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                  </span>
                </div>
                <div className="ai-loader-status">
                  <span className="ai-spark-pulse" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      width="13"
                      height="13"
                      fill="currentColor"
                    >
                      <path d="M12 2l2.2 6.8L21 11l-6.8 2.2L12 20l-2.2-6.8L3 11l6.8-2.2L12 2z" />
                    </svg>
                  </span>
                  <span className="ai-status-text">Writing your review</span>
                  <span className="ai-typing-dots" aria-hidden="true">
                    <span></span>
                    <span></span>
                    <span></span>
                  </span>
                </div>
              </div>
            ) : error ? (
              <p className="review-error">{error}</p>
            ) : reviewDraft ? (
              <p className="review-body-text">
                {displayText}
                {isTyping && <span className="typewriter-cursor"></span>}
              </p>
            ) : (
              <p className="review-placeholder">
                Your review draft will appear here.
              </p>
            )}
          </div>

          <div className="card-ornament-center">
            <span>◆</span>
          </div>

          <button
            type="button"
            disabled={loading || isTyping || !reviewDraft}
            onClick={handleCopyAndRedirect}
            className={`full-luxury-copy-btn ${copied ? "copied" : ""}`}
          >
            <span>
              {copied
                ? CLIENT_CONFIG.googleReviewUrl
                  ? "Copied! Opening Google..."
                  : "Copied!"
                : "Copy & Paste on Google"}
            </span>
          </button>

          <p className="card-disclaimer-note">
            {notice || "Please review the wording before posting."}
          </p>
        </div>

        {/* =========================================
            QUICK ACTIONS (SCULPTED 3D WARM CREAM & ROYAL MAROON BUTTONS)
            ========================================= */}
        <div className="quick-actions-card">
          <div className="soft-action-grid">
            <div className="action-row-upper">
              {CLIENT_CONFIG.phone?.trim() && (
                <a
                  href={`tel:${CLIENT_CONFIG.phone.trim()}`}
                  className="soft-circle-action"
                >
                  <div className="icon-disc">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.85"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M21.2 16.6v2.7a1.9 1.9 0 0 1-2.1 1.9 18.6 18.6 0 0 1-8.1-2.9 18.3 18.3 0 0 1-5.6-5.6 18.6 18.6 0 0 1-2.9-8.1A1.9 1.9 0 0 1 4.4 2.5h2.7a1.9 1.9 0 0 1 1.9 1.6c.1.9.3 1.8.7 2.6a1.9 1.9 0 0 1-.4 2l-1.1 1.1a15 15 0 0 0 5.6 5.6l1.1-1.1a1.9 1.9 0 0 1 2-.4c.8.3 1.7.6 2.6.7a1.9 1.9 0 0 1 1.7 2z" />
                    </svg>
                  </div>
                  <span className="icon-tag">Call</span>
                </a>
              )}

              {CLIENT_CONFIG.cleanPhone?.trim() && (
                <a
                  href={`https://wa.me/${CLIENT_CONFIG.cleanPhone.trim()}`}
                  target="_blank"
                  rel="noreferrer"
                  className="soft-circle-action"
                >
                  <div className="icon-disc">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.85"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21z" />
                      <g transform="translate(12 11.7) scale(0.46) translate(-12 -12)">
                        <path
                          fill="currentColor"
                          style={{ stroke: "none" }}
                          d="M21.2 16.6v2.7a1.9 1.9 0 0 1-2.1 1.9 18.6 18.6 0 0 1-8.1-2.9 18.3 18.3 0 0 1-5.6-5.6 18.6 18.6 0 0 1-2.9-8.1A1.9 1.9 0 0 1 4.4 2.5h2.7a1.9 1.9 0 0 1 1.9 1.6c.1.9.3 1.8.7 2.6a1.9 1.9 0 0 1-.4 2l-1.1 1.1a15 15 0 0 0 5.6 5.6l1.1-1.1a1.9 1.9 0 0 1 2-.4c.8.3 1.7.6 2.6.7a1.9 1.9 0 0 1 1.7 2z"
                        />
                      </g>
                    </svg>
                  </div>
                  <span className="icon-tag">WhatsApp</span>
                </a>
              )}

              {CLIENT_CONFIG.phone?.trim() && (
                <button
                  type="button"
                  onClick={handleSaveContact}
                  className="soft-circle-action"
                >
                  <div className="icon-disc">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.85"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="9.5" cy="7.5" r="3.8" />
                      <path d="M2.8 20.2v-1.4a4.8 4.8 0 0 1 4.8-4.8h3.8a4.8 4.8 0 0 1 4.8 4.8v1.4" />
                      <path d="M19.5 7.5v5.4M16.8 10.2h5.4" />
                    </svg>
                  </div>
                  <span className="icon-tag">Save Contact</span>
                </button>
              )}

              {CLIENT_CONFIG.mapsDirectionUrl?.trim() && (
                <a
                  href={CLIENT_CONFIG.mapsDirectionUrl.trim()}
                  target="_blank"
                  rel="noreferrer"
                  className="soft-circle-action"
                >
                  <div className="icon-disc">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.85"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M12 21s-6.8-5.6-6.8-11.2a6.8 6.8 0 1 1 13.6 0C18.8 15.4 12 21 12 21z" />
                      <circle cx="12" cy="9.8" r="2.6" />
                    </svg>
                  </div>
                  <span className="icon-tag">Directions</span>
                </a>
              )}
            </div>

            <div className="action-row-lower">
              {CLIENT_CONFIG.instagramUrl?.trim() && (
                <a
                  href={CLIENT_CONFIG.instagramUrl.trim()}
                  target="_blank"
                  rel="noreferrer"
                  className="soft-circle-action"
                >
                  <div className="icon-disc">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.85"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect x="2.5" y="2.5" width="19" height="19" rx="5.2" />
                      <circle cx="12" cy="12" r="4.2" />
                      <circle
                        cx="17.4"
                        cy="6.6"
                        r="1"
                        fill="currentColor"
                        stroke="none"
                      />
                    </svg>
                  </div>
                  <span className="icon-tag">Instagram</span>
                </a>
              )}

              {CLIENT_CONFIG.facebookUrl?.trim() && (
                <a
                  href={CLIENT_CONFIG.facebookUrl.trim()}
                  target="_blank"
                  rel="noreferrer"
                  className="soft-circle-action"
                >
                  <div className="icon-disc">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.85"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M17.5 3h-2.8a4.7 4.7 0 0 0-4.7 4.7v2.8H7v3.6h3V21h3.7v-6.9h3l.8-3.6h-3.8V7.8c0-.7.5-1.2 1.2-1.2h2.6V3z" />
                    </svg>
                  </div>
                  <span className="icon-tag">Facebook</span>
                </a>
              )}

              {CLIENT_CONFIG.websiteUrl?.trim() && (
                <a
                  href={CLIENT_CONFIG.websiteUrl.trim()}
                  target="_blank"
                  rel="noreferrer"
                  className="soft-circle-action"
                >
                  <div className="icon-disc">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.85"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <circle cx="12" cy="12" r="9.5" />
                      <path d="M2.5 12h19" />
                      <path d="M12 2.5a14.5 14.5 0 0 1 3.8 9.5A14.5 14.5 0 0 1 12 21.5 14.5 14.5 0 0 1 8.2 12 14.5 14.5 0 0 1 12 2.5z" />
                    </svg>
                  </div>
                  <span className="icon-tag">Website</span>
                </a>
              )}

              {CLIENT_CONFIG.googlePageUrl?.trim() && (
                <a
                  href={CLIENT_CONFIG.googlePageUrl.trim()}
                  target="_blank"
                  rel="noreferrer"
                  className="soft-circle-action"
                >
                  <div className="icon-disc">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M20.945 11a9 9 0 1 1-3.284-5.997l-2.655 2.392A5.5 5.5 0 1 0 17.125 14H13v-3h7.945z" />
                    </svg>
                  </div>
                  <span className="icon-tag">Google Page</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* =========================================
            PHOTO GALLERY
            ========================================= */}
        <section
          className="cafe-gallery-section"
          aria-label="Samsung Experience Store Ambala Cantt showroom gallery"
        >
          <div className="gallery-heading">
            <span className="gallery-eyebrow">
              SAMSUNG SMARTCAFE • AMBALA CANTT
            </span>

            <h2 className="gallery-title">Explore Samsung Store &amp; Demos</h2>

            <p className="gallery-subtitle">
              Galaxy S26, Z Fold/Flip, A Series, Watch Ultra, Buds4, Tab S/A &amp; Galaxy Book6
            </p>
          </div>

          <div
            className="gallery-slider"
            onTouchStart={handleGalleryTouchStart}
            onTouchEnd={handleGalleryTouchEnd}
            onTouchCancel={() => {
              galleryTouchStartXRef.current = 0;
            }}
          >
            <div
              className="gallery-track"
              style={{
                transform: `translate3d(-${galleryIndex * 100}%, 0, 0)`,
              }}
            >
              {isDemoGallery
                ? Array.from({ length: PLACEHOLDER_COUNT }).map((_, index) => (
                    <div
                      className="gallery-slide"
                      key={`gallery-placeholder-${index + 1}`}
                    >
                      <div className="gallery-image-frame gallery-placeholder-frame">
                        <div className="gallery-placeholder-inner">
                          <div className="gallery-placeholder-icon">
                            <svg
                              viewBox="0 0 24 24"
                              width="26"
                              height="26"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.7"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                              <circle cx="12" cy="13" r="4" />
                            </svg>
                          </div>
                          <p className="gallery-placeholder-title">
                            Insert your photo here
                          </p>
                          <p className="gallery-placeholder-hint">
                            Photo {index + 1} • add photo{index + 1}.
                            {GALLERY_EXT} in public folder
                          </p>
                        </div>
                      </div>
                    </div>
                  ))
                : galleryPhotos.map((src, index) => (
                    <div
                      className="gallery-slide"
                      key={`gallery-photo-${index + 1}`}
                    >
                      <div className="gallery-image-frame">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={src}
                          alt={`${CLIENT_CONFIG.businessName} gallery photo ${index + 1}`}
                          className="gallery-real-img"
                          loading={index === 0 ? "eager" : "lazy"}
                          decoding="async"
                          draggable={false}
                        />
                      </div>
                    </div>
                  ))}
            </div>

            <button
              type="button"
              className="gallery-arrow gallery-arrow-left"
              onClick={handleGalleryPrevious}
              aria-label="Previous gallery photo"
            >
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            <button
              type="button"
              className="gallery-arrow gallery-arrow-right"
              onClick={handleGalleryNext}
              aria-label="Next gallery photo"
            >
              <svg
                viewBox="0 0 24 24"
                width="19"
                height="19"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          </div>

          <div className="gallery-bottom-controls">
            <div className="gallery-dots" aria-label="Gallery slides">
              {Array.from({ length: slideCount }).map((_, index) => (
                <button
                  key={`gallery-dot-${index + 1}`}
                  type="button"
                  className={`gallery-dot ${
                    galleryIndex === index ? "active" : ""
                  }`}
                  onClick={() => setGalleryIndex(index)}
                  aria-label={`Show photo ${index + 1}`}
                  aria-current={galleryIndex === index ? "true" : undefined}
                />
              ))}
            </div>

            <span className="gallery-counter">
              {String(galleryIndex + 1).padStart(2, "0")}
              <span className="gallery-counter-divider"> / </span>
              {String(slideCount).padStart(2, "0")}
            </span>
          </div>
        </section>

        {/* Map Card */}
        <div className="embedded-map-card">
          <a
            href={CLIENT_CONFIG.googlePageUrl || CLIENT_CONFIG.mapsDirectionUrl}
            target="_blank"
            rel="noreferrer"
            className="map-card-header-link"
          >
            <div className="address-highlight-box">
              <p className="agency-clean-address">
                <strong>Address:</strong> {CLIENT_CONFIG.fullAddress}
              </p>
            </div>

            <div className="map-card-header">
              <span>Visit Us • Nicholson Road, Ambala Cantt (10 AM – 9 PM)</span>
            </div>
          </a>

          <div className="map-iframe-container">
            <iframe
              title={`${CLIENT_CONFIG.businessName} Location`}
              src={MAP_EMBED_URL}
              width="100%"
              height="170"
              style={{ border: 0, display: "block" }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <a
            href={CLIENT_CONFIG.mapsDirectionUrl}
            target="_blank"
            rel="noreferrer"
            className="map-directions-link"
          >
            Get Directions on Google Maps &rarr;
          </a>
        </div>

        {/* Mini Footer */}
        <footer className="mini-footer">
          <span className="mini-footer-pill">
            Powered by <strong>{CLIENT_CONFIG.agencyName}</strong>
            <span className="mini-footer-dot">•</span>
            Get QR:
            <a href={AGENCY_WA_LINK} target="_blank" rel="noreferrer">
              {CLIENT_CONFIG.agencyPhoneDisplay}
            </a>
          </span>
        </footer>
      </div>

      <style jsx global>{`
        @import url("https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,600;0,700;0,800;1,500;1,600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap");

        /* =========================================
           SAMSUNG EXPERIENCE STORE — SADAR BAZAR, AMBALA CANTT
           FULL 3D TACTILE DEPTH + SOFT SHADOW SYSTEM:
           PORCELAIN IVORY (#f8f3ec) + IMPERIAL WINE-MAROON (#631424) + BRUSHED CHAMPAGNE GOLD (#a88446)
           ========================================= */

        :root {
          --brand: #631424;
          --brand-mid: #851f33;
          --brand-dark: #380913;
          --brand-light: #faf4ec;
          --gold: #a8823c;
          --gold-soft: #d9be89;
          --ink: #2a171b;
          --muted: #705d60;
          --border: rgba(186, 152, 92, 0.42);
          --line: #eae0d2;
          --surface: #fffefb;
          --shadow: 0 18px 38px rgba(48, 10, 19, 0.11), 0 4px 10px rgba(48, 10, 19, 0.06);
        }

        html,
        body {
          margin: 0 !important;
          padding: 0 !important;
          background: #f8f3ec !important;
          min-height: 100% !important;
          overflow-x: hidden !important;
          -webkit-font-smoothing: antialiased;
        }

        /* =========================================
           DIMENSIONAL GPU-SAFE ANIMATED BACKGROUND
           ========================================= */

        .bg-ambient-layer {
          position: fixed;
          inset: 0;
          width: 100%;
          height: 100vh;
          height: 100lvh;
          overflow: hidden;
          pointer-events: none;
          z-index: 0;
        }

        .bg-silk-sheen {
          position: absolute;
          top: -35%;
          left: -45%;
          width: 190%;
          height: 170%;
          background: linear-gradient(
            115deg,
            transparent 35%,
            rgba(255, 253, 249, 0.78) 48%,
            rgba(220, 192, 136, 0.22) 52%,
            transparent 66%
          );
          animation: silkDrift 14s ease-in-out infinite alternate;
        }

        @keyframes silkDrift {
          0% {
            transform: translate3d(-10%, -3%, 0) rotate(-3deg);
          }
          100% {
            transform: translate3d(10%, 3%, 0) rotate(3deg);
          }
        }

        .bg-orb {
          position: absolute;
          border-radius: 50%;
          animation: orbFloat 10s ease-in-out infinite alternate;
        }

        .bg-orb-gold {
          width: 360px;
          height: 360px;
          top: -140px;
          left: -115px;
          background: radial-gradient(
            circle,
            rgba(218, 184, 120, 0.38) 0%,
            rgba(218, 184, 120, 0.12) 48%,
            transparent 72%
          );
        }

        .bg-orb-maroon {
          width: 350px;
          height: 350px;
          top: 32%;
          right: -155px;
          background: radial-gradient(
            circle,
            rgba(99, 20, 36, 0.12) 0%,
            rgba(99, 20, 36, 0.04) 50%,
            transparent 72%
          );
          animation-duration: 12s;
          animation-delay: -4s;
        }

        .bg-orb-blush {
          width: 380px;
          height: 380px;
          bottom: -115px;
          left: -130px;
          background: radial-gradient(
            circle,
            rgba(226, 192, 134, 0.34) 0%,
            rgba(226, 192, 134, 0.09) 50%,
            transparent 72%
          );
          animation-duration: 13s;
          animation-delay: -7s;
        }

        @keyframes orbFloat {
          0% {
            transform: translate3d(0, 0, 0) scale(1);
          }
          100% {
            transform: translate3d(18px, 24px, 0) scale(1.08);
          }
        }

        .bg-rosette {
          position: absolute;
          opacity: 0.2;
        }

        .bg-rosette-top {
          width: 190px;
          height: 190px;
          top: 44px;
          left: -74px;
          animation: rosetteSpin 36s linear infinite;
        }

        .bg-rosette-bottom {
          width: 220px;
          height: 220px;
          bottom: 58px;
          right: -84px;
          animation: rosetteSpinReverse 42s linear infinite;
        }

        @keyframes rosetteSpin {
          to {
            transform: rotate(360deg);
          }
        }

        @keyframes rosetteSpinReverse {
          to {
            transform: rotate(-360deg);
          }
        }

        .bg-mote {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            #dfc080 0%,
            rgba(168, 130, 60, 0) 70%
          );
          animation: moteFloat 8s ease-in-out infinite alternate;
        }

        .mote-1 {
          width: 8px;
          height: 8px;
          top: 16%;
          right: 14%;
        }

        .mote-2 {
          width: 6px;
          height: 6px;
          top: 42%;
          left: 10%;
          animation-duration: 9.5s;
          animation-delay: -2s;
        }

        .mote-3 {
          width: 7px;
          height: 7px;
          bottom: 28%;
          right: 11%;
          animation-duration: 10.5s;
          animation-delay: -4s;
        }

        .mote-4 {
          width: 6px;
          height: 6px;
          bottom: 14%;
          left: 18%;
          animation-duration: 8.5s;
          animation-delay: -6s;
        }

        @keyframes moteFloat {
          0% {
            transform: translate3d(0, 0, 0) scale(0.8);
            opacity: 0.3;
          }
          100% {
            transform: translate3d(8px, -18px, 0) scale(1.25);
            opacity: 0.85;
          }
        }

        @keyframes cardAppear {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* =========================================
           2.1-SECOND TRUE 3D FLAGSHIP GALAXY INTRO OVERLAY
           ========================================= */

        .galaxy-intro-overlay {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
          background: radial-gradient(
            circle at 50% 42%,
            #541020 0%,
            #300711 58%,
            #170208 100%
          );
          opacity: 1;
          transition: opacity 0.4s ease, transform 0.4s ease;
        }

        .galaxy-intro-overlay::before {
          content: "";
          position: absolute;
          inset: 0;
          background-image: radial-gradient(
            rgba(223, 192, 128, 0.13) 1px,
            transparent 1px
          );
          background-size: 28px 28px;
          pointer-events: none;
        }

        .galaxy-intro-overlay.fading {
          opacity: 0;
          transform: scale(1.04);
          pointer-events: none;
        }

        .galaxy-intro-glow {
          position: absolute;
          width: 360px;
          height: 360px;
          border-radius: 50%;
          background: radial-gradient(
            circle,
            rgba(223, 192, 128, 0.36) 0%,
            rgba(133, 31, 51, 0.24) 52%,
            transparent 74%
          );
          transform: scale(0.86);
          transition: transform 0.72s ease;
        }

        .galaxy-intro-overlay.powered .galaxy-intro-glow {
          transform: scale(1.42);
        }

        .galaxy-intro-card {
          position: relative;
          z-index: 2;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          padding: 20px 16px;
        }

        .galaxy-3d-stage {
          position: relative;
          width: 256px;
          height: 184px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 14px;
          perspective: 900px;
        }

        .galaxy-halo {
          position: absolute;
          left: 50%;
          top: 52%;
          border-radius: 50%;
          transform: translate(-50%, -50%) scale(0.4);
          opacity: 0;
          pointer-events: none;
        }

        .ring-1 {
          width: 90px;
          height: 90px;
          border: 2px solid rgba(223, 192, 128, 0.85);
        }

        .ring-2 {
          width: 68px;
          height: 68px;
          border: 1.5px solid rgba(255, 245, 224, 0.75);
        }

        .galaxy-intro-overlay.powered .ring-1 {
          animation: galaxyHaloPulse 1.05s ease-out forwards;
        }

        .galaxy-intro-overlay.powered .ring-2 {
          animation: galaxyHaloPulse 0.9s ease-out 0.14s forwards;
        }

        @keyframes galaxyHaloPulse {
          0% {
            opacity: 0.92;
            transform: translate(-50%, -50%) scale(0.48);
          }
          100% {
            opacity: 0;
            transform: translate(-50%, -50%) scale(2.9);
          }
        }

        .galaxy-3d-model {
          position: relative;
          z-index: 2;
          transform: rotateX(16deg) rotateY(-18deg) translateY(22px) scale(0.84);
          transform-style: preserve-3d;
          opacity: 0;
          filter: drop-shadow(0 20px 30px rgba(0, 0, 0, 0.65));
          transition:
            transform 0.68s cubic-bezier(0.22, 1.24, 0.36, 1),
            opacity 0.45s ease;
        }

        .galaxy-intro-overlay.powered .galaxy-3d-model {
          transform: rotateX(0deg) rotateY(0deg) translateY(0) scale(1);
          opacity: 1;
          animation: galaxy3dFloat 2.4s ease-in-out 0.55s infinite alternate;
        }

        @keyframes galaxy3dFloat {
          0% {
            transform: rotateX(2deg) rotateY(-4deg) translateY(0px);
          }
          100% {
            transform: rotateX(-2deg) rotateY(4deg) translateY(-6px);
          }
        }

        .galaxy-fold-float {
          transform-box: fill-box;
          transform-origin: left center;
          transition: transform 0.75s cubic-bezier(0.22, 1, 0.36, 1);
          transform: scaleX(0.65) skewY(6deg);
        }

        .galaxy-intro-overlay.powered .galaxy-fold-float {
          transform: scaleX(1) skewY(0deg);
        }

        .galaxy-ai-star {
          transform-box: fill-box;
          transform-origin: center;
        }

        .galaxy-intro-overlay.powered .galaxy-ai-star {
          animation: starPulse3d 1.2s ease-in-out infinite alternate;
        }

        @keyframes starPulse3d {
          0% {
            transform: scale(0.88) rotate(0deg);
            opacity: 0.82;
          }
          100% {
            transform: scale(1.12) rotate(12deg);
            opacity: 1;
          }
        }

        .galaxy-sparkle {
          transform-box: fill-box;
          transform-origin: center;
          opacity: 0;
        }

        .galaxy-intro-overlay.powered .galaxy-sparkle {
          animation: galaxyTwinkle 1.15s ease-in-out infinite alternate;
        }

        .galaxy-intro-overlay.powered .sp-2 {
          animation-delay: 0.25s;
        }

        @keyframes galaxyTwinkle {
          0% {
            opacity: 0.25;
            transform: scale(0.72) rotate(0deg);
          }
          100% {
            opacity: 1;
            transform: scale(1.18) rotate(22deg);
          }
        }

        .galaxy-intro-meta {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .galaxy-intro-brand {
          font-family: "Playfair Display", Georgia, serif;
          font-size: 23px;
          font-weight: 800;
          color: #fffdf8;
          margin: 0;
          letter-spacing: 0.2px;
          text-shadow: 0 4px 16px rgba(0, 0, 0, 0.55);
        }

        .galaxy-intro-pill {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          padding: 6px 14px;
          border-radius: 999px;
          background: rgba(255, 255, 255, 0.08);
          border: 1px solid rgba(223, 192, 128, 0.48);
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 1.4px;
          color: #f6e4bc;
          box-shadow: 0 6px 16px rgba(0, 0, 0, 0.35);
        }

        .galaxy-pill-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: #dfc080;
          box-shadow: 0 0 10px #dfc080;
        }

        /* =========================================
           MAIN LAYOUT + PORCELAIN IVORY BACKGROUND
           ========================================= */

        .soft-luxury-viewport {
          position: relative;
          min-height: 100vh;
          min-height: 100dvh;
          background:
            radial-gradient(ellipse at 14% 6%, #f3eadc 0%, transparent 48%),
            radial-gradient(ellipse at 88% 30%, #f5e6e9 0%, transparent 46%),
            radial-gradient(rgba(99, 20, 36, 0.04) 1px, transparent 1px),
            linear-gradient(175deg, #fbf8f3 0%, #f8f3ec 52%, #f2e9de 100%);
          background-size: 100% 100%, 100% 100%, 26px 26px, 100% 100%;
          padding: 10px 16px 24px;
          box-sizing: border-box;
          font-family: "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont,
            "Segoe UI", Roboto, sans-serif;
          color: var(--ink);
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .main-content-flow {
          position: relative;
          z-index: 2;
          width: 100%;
          max-width: 410px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
        }

        .brand-medallion-badge {
          margin-top: 2px;
          margin-bottom: 2px;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .logo-circle-container {
          position: relative;
          width: 94px;
          height: 94px;
          border-radius: 50%;
          background: linear-gradient(145deg, #8a2136, #631424 55%, #380913);
          overflow: hidden;
          display: grid;
          place-items: center;
          margin: 8px 0 16px;
          animation: floatLogo 3.6s ease-in-out infinite;
          border: 1.5px solid #dfc080;
          box-shadow:
            0 0 0 5px #ffffff,
            0 0 0 6.5px #cfa960,
            0 16px 30px rgba(56, 9, 19, 0.26),
            0 5px 10px rgba(56, 9, 19, 0.14),
            inset 0 2.5px 5px rgba(255, 250, 238, 0.38),
            inset 0 -4px 8px rgba(28, 3, 9, 0.42);
          transition: transform 0.2s ease;
        }

        .logo-circle-container:active {
          transform: scale(0.95);
        }

        .logo-img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          border-radius: 50%;
          display: block;
          user-select: none;
          -webkit-user-drag: none;
        }

        .logo-monogram {
          font-family: "Playfair Display", Georgia, serif;
          font-size: 32px;
          font-weight: 800;
          letter-spacing: 1px;
          color: #faf0d7;
          text-shadow: 0 2px 6px rgba(24, 3, 8, 0.45);
        }

        @keyframes floatLogo {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-6px);
          }
        }

        .brand-main-title {
          font-family: "Playfair Display", Georgia, serif;
          font-size: 24px;
          line-height: 1.18;
          font-weight: 800;
          color: var(--brand-dark);
          margin: 0 0 3px;
          letter-spacing: 0.1px;
          text-shadow: 0 1px 0 rgba(255, 255, 255, 0.85);
        }

        .brand-serif-subtitle {
          font-family: "Playfair Display", Georgia, serif;
          font-style: italic;
          font-size: 12px;
          font-weight: 600;
          color: var(--gold);
          margin: 0 0 3px;
        }

        .royal-shahi-divider {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 76%;
          margin: 2px auto 3px;
          gap: 10px;
        }

        .divider-line {
          flex: 1;
          height: 1px;
          background: linear-gradient(90deg, transparent, #d4b476, transparent);
        }

        .divider-crest {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          color: var(--gold);
          animation: crestPulse 3s ease-in-out infinite;
        }

        @keyframes crestPulse {
          0%,
          100% {
            transform: scale(1);
            opacity: 0.85;
          }
          50% {
            transform: scale(1.1);
            opacity: 1;
          }
        }

        .stars-cluster {
          display: flex;
          gap: 4px;
          color: #c29542;
          font-size: 13.5px;
          line-height: 1;
          margin: 0 0 8px;
          filter: drop-shadow(0 2px 3px rgba(164, 126, 60, 0.3));
        }

        /* =========================================
           TACTILE 3D EMBOSSED KEYWORD PILLS (Exact Staggered Cloud + 3D Soft-Shadow Depth)
           ========================================= */

        .floating-pills-cloud {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          align-items: center;
          row-gap: 6.5px;
          column-gap: 6px;
          margin: 0 auto 10px;
          padding: 0 2px;
          box-sizing: border-box;
          width: 100%;
        }

        .embossed-pill {
          appearance: none;
          -webkit-appearance: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 3.5px;
          border-radius: 999px;
          padding: 4px 8.5px;
          font-family: inherit;
          font-size: 9.2px;
          font-weight: 600;
          line-height: 1.2;
          letter-spacing: 0.12px;
          white-space: nowrap;

          background: linear-gradient(
            180deg,
            #ffffff 0%,
            #fcf8f2 52%,
            #f1e5d3 100%
          );
          color: #3d1820;
          border: 1px solid #e1d1b7;

          cursor: pointer;

          box-shadow:
            0 2.5px 0 #d9c6a7,
            0 6px 12px rgba(48, 10, 19, 0.1),
            inset 0 1.5px 0 #ffffff,
            inset 0 -1px 2px rgba(164, 126, 60, 0.12);

          transition:
            transform 0.14s ease,
            box-shadow 0.14s ease,
            background 0.16s ease,
            color 0.16s ease,
            border-color 0.16s ease;
        }

        .embossed-pill:hover {
          transform: translateY(-1.5px);
          color: var(--brand-dark);
          border-color: #bfa065;
          background: linear-gradient(
            180deg,
            #ffffff 0%,
            #faf3e6 55%,
            #eddcc2 100%
          );
          box-shadow:
            0 3.5px 0 #cfb891,
            0 8px 16px rgba(48, 10, 19, 0.14),
            inset 0 1.5px 0 #ffffff;
        }

        .embossed-pill:active {
          transform: translateY(2px);
          box-shadow:
            0 0.5px 0 #d1bc99,
            0 2px 4px rgba(48, 10, 19, 0.1);
        }

        .embossed-pill.active {
          background: linear-gradient(
            180deg,
            #8c2137 0%,
            #681425 50%,
            #470b17 100%
          );
          color: #fffdf9;
          font-weight: 600;
          border: 1px solid #3c0813;
          box-shadow:
            0 2.5px 0 #2b050d,
            0 6px 14px rgba(99, 20, 36, 0.34),
            inset 0 1.5px 1px rgba(255, 248, 238, 0.3),
            inset 0 -1.5px 3px rgba(26, 3, 8, 0.35);
        }

        .pill-check {
          color: #f0d7a0;
          font-weight: 700;
          font-size: 9.5px;
          line-height: 1;
        }

        .embossed-pill.active:active {
          transform: translateY(2px);
          box-shadow:
            0 0.5px 0 #2b050d,
            0 2px 5px rgba(99, 20, 36, 0.28);
        }

        /* =========================================
           3D RECESSED LANGUAGE DOCK + RAISED 3D ACTIVE CAPSULE
           ========================================= */

        .capsule-lang-dock {
          display: inline-flex;
          align-items: center;
          background: linear-gradient(180deg, #f3ebdf 0%, #fcf9f4 100%);
          border-radius: 999px;
          padding: 4px;
          gap: 4px;
          margin: 0 auto 10px;
          border: 1px solid #e1d1b7;
          box-shadow:
            0 6px 14px rgba(48, 10, 19, 0.09),
            inset 0 2px 4px rgba(56, 9, 19, 0.08),
            inset 0 -1px 1px #ffffff;
        }

        .capsule-lang-btn {
          appearance: none;
          -webkit-appearance: none;
          padding: 5.5px 16px;
          border-radius: 999px;
          border: 1px solid transparent;
          background: transparent;
          font-family: inherit;
          font-size: 9.5px;
          font-weight: 700;
          letter-spacing: 0.75px;
          color: var(--muted);
          cursor: pointer;

          transition:
            transform 0.14s ease,
            background 0.18s ease,
            box-shadow 0.18s ease,
            color 0.18s ease;
        }

        .capsule-lang-btn.active {
          background: linear-gradient(
            180deg,
            #8c2137 0%,
            #681425 52%,
            #470b17 100%
          );
          color: #ffffff;
          border-color: #3c0813;
          box-shadow:
            0 2.5px 0 #2b050d,
            0 6px 12px rgba(99, 20, 36, 0.34),
            inset 0 1.5px 1px rgba(255, 255, 255, 0.28);
        }

        .capsule-lang-btn:active {
          transform: translateY(1.5px);
        }

        /* =========================================
           3D ELEVATED SECTION CARDS + SOFT LAYERED SHADOWS
           ========================================= */

        .signature-review-box,
        .quick-actions-card,
        .cafe-gallery-section,
        .embedded-map-card {
          position: relative;
          background: linear-gradient(180deg, #ffffff 0%, #fffcf7 100%);
          border: 1px solid var(--border);
          box-shadow:
            0 3.5px 0 #e6d7c1,
            0 18px 36px rgba(48, 10, 19, 0.11),
            0 5px 12px rgba(48, 10, 19, 0.06),
            inset 0 2px 1px #ffffff,
            inset 0 -2px 5px rgba(164, 126, 60, 0.08);
          animation: cardAppear 0.55s ease both;
        }

        .signature-review-box::before,
        .quick-actions-card::before,
        .cafe-gallery-section::before,
        .embedded-map-card::before {
          content: "";
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 3.5px;
          background: linear-gradient(
            90deg,
            #631424 0%,
            #631424 50%,
            #c29848 50%,
            #c29848 100%
          );
        }

        /* =========================================
           REVIEW CARD + 3D RECESSED WELL & WAITING LOADER
           ========================================= */

        .signature-review-box {
          width: 100%;
          border-radius: 23px;
          padding: 16px;
          box-sizing: border-box;
          margin-bottom: 18px;
          text-align: left;
          color: var(--ink);
          overflow: hidden;
        }

        .box-top-ribbon {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 9px;
        }

        .label-badge {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 10px;
          font-weight: 700;
          letter-spacing: 1px;
          color: var(--muted);
          text-transform: uppercase;
        }

        .dot-ping {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--gold);
          box-shadow: 0 0 0 3px #f6efe2;
        }

        .top-rewrite-btn {
          appearance: none;
          -webkit-appearance: none;
          display: inline-flex;
          align-items: center;

          padding: 6px 13px;
          border-radius: 999px;

          background: linear-gradient(
            180deg,
            #ffffff 0%,
            #faf2e4 58%,
            #f0dfc4 100%
          );
          border: 1px solid #dec9a2;
          color: var(--brand);

          font-family: inherit;
          font-size: 10.5px;
          font-weight: 600;

          cursor: pointer;

          box-shadow:
            0 2.5px 0 #d5be95,
            0 5px 10px rgba(48, 10, 19, 0.1),
            inset 0 1.5px 0 #ffffff;

          transition:
            transform 0.14s ease,
            border-color 0.16s ease,
            box-shadow 0.14s ease;
        }

        .top-rewrite-btn:hover:not(:disabled) {
          transform: translateY(-1.5px);
          border-color: #bfa065;
          box-shadow:
            0 3.5px 0 #cab184,
            0 7px 14px rgba(48, 10, 19, 0.14),
            inset 0 1.5px 0 #ffffff;
        }

        .top-rewrite-btn:active:not(:disabled) {
          transform: translateY(2px);
          box-shadow:
            0 0.5px 0 #d5be95,
            0 2px 4px rgba(48, 10, 19, 0.1);
        }

        .top-rewrite-btn:disabled {
          opacity: 0.55;
          cursor: not-allowed;
        }

        .review-display-zone {
          min-height: 120px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 13px 14px;
          background: linear-gradient(180deg, #faf6f0 0%, #fffdf9 100%);
          border: 1px solid #e7dac6;
          border-radius: 15px;
          box-shadow:
            inset 0 2px 6px rgba(48, 10, 19, 0.055),
            0 1px 0 #ffffff;
        }

        .ai-loader-stage {
          width: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 13px;
          padding: 6px 2px;
        }

        .ai-loader-lines {
          position: relative;
          width: 100%;
          max-width: 290px;
          display: flex;
          flex-direction: column;
          gap: 9px;
        }

        .ai-skel-line {
          display: block;
          height: 8px;
          border-radius: 999px;
          background: linear-gradient(
            90deg,
            rgba(99, 20, 36, 0.07) 0%,
            rgba(186, 145, 72, 0.34) 48%,
            rgba(99, 20, 36, 0.07) 100%
          );
          background-size: 220% 100%;
          animation: aiLineSweep 1.5s ease-in-out infinite;
        }

        .ai-skel-line.line-1 {
          width: 96%;
          animation-delay: 0s;
        }
        .ai-skel-line.line-2 {
          width: 84%;
          animation-delay: 0.18s;
        }
        .ai-skel-line.line-3 {
          width: 62%;
          animation-delay: 0.36s;
        }

        .ai-writing-nib {
          position: absolute;
          top: -6px;
          left: 0;
          color: var(--brand);
          filter: drop-shadow(0 3px 6px rgba(99, 20, 36, 0.24));
          animation: aiNibWrite 2.2s ease-in-out infinite;
          pointer-events: none;
        }

        .ai-loader-status {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          padding: 5px 12px;
          border-radius: 999px;
          background: var(--brand-light);
          border: 1px solid var(--line);
          box-shadow: 0 2px 6px rgba(48, 10, 19, 0.06);
        }

        .ai-spark-pulse {
          display: inline-flex;
          color: var(--gold);
          animation: aiSparkSpin 1.8s ease-in-out infinite;
        }

        .ai-status-text {
          font-family: "Plus Jakarta Sans", sans-serif;
          font-size: 11px;
          font-weight: 600;
          color: var(--brand);
          letter-spacing: 0.2px;
        }

        .ai-typing-dots {
          display: inline-flex;
          align-items: center;
          gap: 3px;
          margin-left: 1px;
        }

        .ai-typing-dots span {
          width: 4px;
          height: 4px;
          border-radius: 50%;
          background: var(--gold);
          animation: aiDotBounce 1.1s ease-in-out infinite;
        }

        .ai-typing-dots span:nth-child(2) {
          animation-delay: 0.18s;
        }
        .ai-typing-dots span:nth-child(3) {
          animation-delay: 0.36s;
        }

        @keyframes aiLineSweep {
          0% {
            background-position: 100% 0;
          }
          100% {
            background-position: -120% 0;
          }
        }

        @keyframes aiNibWrite {
          0% {
            transform: translate3d(18px, 0px, 0) rotate(-6deg);
            opacity: 0.85;
          }
          32% {
            transform: translate3d(210px, 2px, 0) rotate(6deg);
            opacity: 1;
          }
          38% {
            transform: translate3d(28px, 16px, 0) rotate(-6deg);
            opacity: 0.9;
          }
          68% {
            transform: translate3d(195px, 18px, 0) rotate(5deg);
            opacity: 1;
          }
          74% {
            transform: translate3d(34px, 32px, 0) rotate(-6deg);
            opacity: 0.9;
          }
          95% {
            transform: translate3d(150px, 33px, 0) rotate(4deg);
            opacity: 1;
          }
          100% {
            transform: translate3d(18px, 0px, 0) rotate(-6deg);
            opacity: 0.85;
          }
        }

        @keyframes aiSparkSpin {
          0%,
          100% {
            transform: scale(0.88) rotate(0deg);
            opacity: 0.7;
          }
          50% {
            transform: scale(1.16) rotate(45deg);
            opacity: 1;
          }
        }

        @keyframes aiDotBounce {
          0%,
          80%,
          100% {
            transform: translateY(0);
            opacity: 0.35;
          }
          40% {
            transform: translateY(-3.5px);
            opacity: 1;
          }
        }

        .review-body-text {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 14.5px;
          font-weight: 400;
          line-height: 1.66;
          color: var(--ink);
          margin: 0;
          width: 100%;
          white-space: pre-wrap;
        }

        .review-placeholder {
          font-family: Georgia, "Times New Roman", serif;
          font-size: 13.5px;
          font-style: italic;
          color: #9e8a84;
          margin: 0;
        }

        .review-error {
          font-size: 12px;
          color: #a61c2e;
          margin: 0;
        }

        .typewriter-cursor {
          display: inline-block;
          width: 2px;
          height: 13px;
          background: var(--gold);
          margin-left: 3px;
          vertical-align: middle;
          animation: blink 0.7s infinite;
        }

        @keyframes blink {
          0%,
          100% {
            opacity: 1;
          }
          50% {
            opacity: 0;
          }
        }

        .card-ornament-center {
          text-align: center;
          color: var(--gold-soft);
          font-size: 7px;
          margin: 6px 0 9px;
        }

        /* =========================================
           MAIN COPY BUTTON (3D Glossy Sculpted Imperial Wine Pill)
           ========================================= */

        .full-luxury-copy-btn {
          position: relative;
          overflow: hidden;

          width: 100%;
          min-height: 50px;
          border-radius: 999px;

          background: linear-gradient(
            180deg,
            #8c2137 0%,
            #681425 52%,
            #470b17 100%
          );
          border: 1px solid #3c0813;
          color: #ffffff;
          text-shadow: 0 1px 2px rgba(34, 4, 10, 0.45);

          font-family: inherit;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.25px;
          cursor: pointer;

          box-shadow:
            0 4px 0 #2e050e,
            0 12px 24px rgba(99, 20, 36, 0.34),
            0 4px 8px rgba(56, 9, 19, 0.18),
            inset 0 1.5px 2px rgba(255, 248, 238, 0.38),
            inset 0 -3px 5px rgba(28, 3, 9, 0.38);

          transition:
            transform 0.16s ease,
            background 0.2s ease,
            box-shadow 0.16s ease,
            opacity 0.18s ease;
        }

        .full-luxury-copy-btn::before {
          content: "";
          position: absolute;
          top: 1px;
          left: 14px;
          right: 14px;
          height: 44%;
          border-radius: 999px;
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.28),
            rgba(255, 255, 255, 0)
          );
          pointer-events: none;
        }

        .full-luxury-copy-btn::after {
          content: "";
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          width: 44%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 244, 218, 0.3),
            transparent
          );
          animation: btnShine 3.8s infinite;
        }

        @keyframes btnShine {
          0%,
          55% {
            transform: translate3d(-150%, 0, 0) skewX(-20deg);
          }
          100% {
            transform: translate3d(350%, 0, 0) skewX(-20deg);
          }
        }

        .full-luxury-copy-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow:
            0 5.5px 0 #2e050e,
            0 15px 28px rgba(99, 20, 36, 0.4),
            0 5px 10px rgba(56, 9, 19, 0.2),
            inset 0 1.5px 2px rgba(255, 248, 238, 0.44);
        }

        .full-luxury-copy-btn:active:not(:disabled) {
          transform: translateY(3px) scale(0.99);
          box-shadow:
            0 1px 0 #2e050e,
            0 3px 8px rgba(99, 20, 36, 0.28),
            inset 0 3px 6px rgba(28, 3, 9, 0.36);
        }

        .full-luxury-copy-btn.copied {
          background: linear-gradient(
            180deg,
            #d4ab5a 0%,
            #b2883a 52%,
            #8a6320 100%
          );
          border-color: #705018;
          box-shadow:
            0 4px 0 #593e10,
            0 12px 24px rgba(164, 126, 60, 0.34),
            inset 0 1.5px 2px rgba(255, 250, 236, 0.42);
        }

        .full-luxury-copy-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
          box-shadow: none;
        }

        .full-luxury-copy-btn:disabled::after {
          display: none;
        }

        .card-disclaimer-note {
          font-size: 9.5px;
          color: var(--muted);
          line-height: 1.5;
          text-align: center;
          margin: 8px 0 0;
        }

        /* =========================================
           QUICK ACTIONS CARD (SCULPTED 3D SPHERICAL DOME BUTTONS)
           ========================================= */

        .quick-actions-card {
          width: 100%;
          border-radius: 23px;
          padding: 18px 10px;
          box-sizing: border-box;
          margin-bottom: 18px;
          overflow: hidden;
        }

        .soft-action-grid {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 15px;
          width: 100%;
        }

        .action-row-upper,
        .action-row-lower {
          display: flex;
          flex-wrap: nowrap;
          justify-content: center;
          align-items: flex-start;
          gap: 6px;
          width: 100%;
        }

        .action-row-lower:empty {
          display: none;
        }

        .soft-circle-action {
          flex: 1 1 0;
          max-width: 88px;
          min-width: 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: flex-start;
          gap: 7px;

          text-decoration: none !important;
          color: var(--brand);

          background: transparent;
          border: none;
          font-family: inherit;

          cursor: pointer;
          padding: 2px 2px 4px;

          -webkit-tap-highlight-color: transparent;

          transition: transform 0.18s ease, color 0.18s ease;
        }

        .soft-circle-action:hover {
          transform: translateY(-3px);
        }

        .soft-circle-action:active {
          transform: translateY(2px) scale(0.95);
        }

        .soft-circle-action:focus-visible {
          outline: 3px solid #d4bc8e;
          outline-offset: 3px;
          border-radius: 14px;
        }

        .icon-disc {
          position: relative;
          overflow: hidden;

          width: 52px;
          height: 52px;
          border-radius: 50%;

          background: linear-gradient(
            145deg,
            #ffffff 0%,
            #faf3e7 50%,
            #eddcc2 100%
          );
          color: var(--brand);

          display: grid;
          place-items: center;

          border: 1px solid #dfc9a3;

          box-shadow:
            0 3.5px 0 #d4bc95,
            0 10px 18px rgba(48, 10, 19, 0.15),
            0 3px 6px rgba(48, 10, 19, 0.08),
            inset 0 2px 3px rgba(255, 255, 255, 1),
            inset 0 -3px 5px rgba(164, 126, 60, 0.2);

          transition:
            transform 0.16s ease,
            box-shadow 0.16s ease,
            background 0.2s ease,
            border-color 0.2s ease,
            color 0.2s ease;
        }

        .icon-disc::before {
          content: "";
          position: absolute;
          top: 3px;
          left: 8px;
          right: 8px;
          height: 38%;
          border-radius: 50%;
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.96),
            rgba(255, 255, 255, 0)
          );
          pointer-events: none;
        }

        .icon-disc svg {
          position: relative;
          z-index: 1;
          width: 21px;
          height: 21px;
          stroke: currentColor;
          stroke-width: 1.85;
          transition: transform 0.18s ease;
        }

        .soft-circle-action:hover .icon-disc {
          transform: translateY(-2px);
          background: linear-gradient(
            145deg,
            #8c2137 0%,
            #681425 55%,
            #470b17 100%
          );
          border-color: #3c0813;
          color: #faf0d7;
          box-shadow:
            0 4px 0 #2b050d,
            0 13px 22px rgba(99, 20, 36, 0.32),
            0 4px 8px rgba(56, 9, 19, 0.16),
            inset 0 2px 3px rgba(255, 248, 236, 0.36);
        }

        .soft-circle-action:hover .icon-disc::before {
          background: linear-gradient(
            180deg,
            rgba(255, 255, 255, 0.26),
            rgba(255, 255, 255, 0)
          );
        }

        .soft-circle-action:hover .icon-disc svg {
          transform: scale(1.06);
        }

        .soft-circle-action:active .icon-disc {
          transform: translateY(3px) scale(0.96);
          box-shadow:
            0 1px 0 #d4bc95,
            0 3px 6px rgba(48, 10, 19, 0.12);
        }

        .icon-tag {
          font-size: 9.5px;
          font-weight: 600;
          color: var(--ink);
          line-height: 1.3;
          white-space: nowrap;
        }

        /* =========================================
           GALLERY (3D Sculpted Frame & Arrows)
           ========================================= */

        .cafe-gallery-section {
          width: 100%;
          box-sizing: border-box;
          padding: 18px 14px 14px;
          margin: 0 0 18px;
          border-radius: 23px;
          overflow: hidden;
        }

        .gallery-heading {
          text-align: center;
          margin: 0 0 13px;
        }

        .gallery-eyebrow {
          display: inline-block;
          color: var(--gold);
          font-size: 9px;
          font-weight: 800;
          letter-spacing: 2px;
          text-transform: uppercase;
          margin-bottom: 5px;
        }

        .gallery-title {
          font-family: "Playfair Display", Georgia, serif;
          color: var(--brand-dark);
          font-size: 21px;
          font-weight: 800;
          line-height: 1.2;
          margin: 0 0 5px;
        }

        .gallery-subtitle {
          color: var(--muted);
          font-family: "Playfair Display", Georgia, serif;
          font-style: italic;
          font-size: 11.5px;
          line-height: 1.45;
          margin: 0;
        }

        .gallery-slider {
          position: relative;
          width: 100%;
          overflow: hidden;
          border-radius: 16px;
          background: #f6efe6;
          box-shadow:
            inset 0 2px 6px rgba(48, 10, 19, 0.06),
            0 2px 6px rgba(48, 10, 19, 0.05);

          touch-action: pan-y;
          user-select: none;
          -webkit-user-select: none;
        }

        .gallery-track {
          display: flex;
          width: 100%;

          transition: transform 650ms cubic-bezier(0.22, 1, 0.36, 1);

          will-change: transform;
        }

        .gallery-slide {
          flex: 0 0 100%;
          width: 100%;
          min-width: 100%;
          box-sizing: border-box;
        }

        .gallery-image-frame {
          position: relative;
          width: 100%;
          aspect-ratio: 4 / 3;
          min-height: 210px;
          max-height: 290px;

          overflow: hidden;
          border-radius: 16px;

          background: linear-gradient(145deg, #faf4ea, #ffffff);

          border: 1px solid var(--border);
        }

        .gallery-real-img {
          position: absolute;
          inset: 0;
          width: 100%;
          height: 100%;
          object-fit: contain;
          padding: 7px;
          box-sizing: border-box;
          user-select: none;
          -webkit-user-drag: none;
        }

        .gallery-placeholder-frame {
          display: grid;
          place-items: center;
        }

        .gallery-placeholder-inner {
          width: calc(100% - 28px);
          height: calc(100% - 28px);
          box-sizing: border-box;

          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 7px;

          border: 2px dashed #d9be89;
          border-radius: 13px;
          padding: 12px;
          text-align: center;
        }

        .gallery-placeholder-icon {
          width: 52px;
          height: 52px;
          border-radius: 50%;
          display: grid;
          place-items: center;

          color: var(--brand);
          background: linear-gradient(145deg, #ffffff 0%, #f6ede0 100%);
          border: 1px solid #e3d2b6;

          box-shadow:
            0 3px 0 #d7c19c,
            0 8px 14px rgba(48, 10, 19, 0.1),
            inset 0 1.5px 2px #ffffff;

          animation: placeholderPulse 2.4s ease-in-out infinite;
        }

        @keyframes placeholderPulse {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.07);
          }
        }

        .gallery-placeholder-title {
          font-family: "Playfair Display", Georgia, serif;
          font-size: 15px;
          font-weight: 700;
          color: var(--brand-dark);
          margin: 0;
        }

        .gallery-placeholder-hint {
          font-size: 10px;
          color: #8a7578;
          margin: 0;
          line-height: 1.45;
        }

        .gallery-arrow {
          position: absolute;
          z-index: 2;
          top: 50%;
          transform: translateY(-50%);

          width: 34px;
          height: 34px;
          border-radius: 50%;

          display: grid;
          place-items: center;

          background: linear-gradient(180deg, #ffffff 0%, #f5ebdc 100%);
          color: var(--brand-dark);
          border: 1px solid rgba(255, 255, 255, 0.96);

          box-shadow:
            0 2.5px 0 #d7c19c,
            0 7px 14px rgba(48, 10, 19, 0.18),
            inset 0 1.5px 2px #ffffff;

          cursor: pointer;

          transition:
            background 0.18s ease,
            transform 0.18s ease,
            box-shadow 0.18s ease;

          -webkit-tap-highlight-color: transparent;
        }

        .gallery-arrow-left {
          left: 9px;
        }

        .gallery-arrow-right {
          right: 9px;
        }

        .gallery-arrow:hover {
          background: linear-gradient(180deg, #8c2137 0%, #631424 100%);
          color: #f8e8c6;
          box-shadow:
            0 2.5px 0 #2e050e,
            0 8px 16px rgba(99, 20, 36, 0.3);
        }

        .gallery-arrow:active {
          transform: translateY(-50%) scale(0.91);
        }

        .gallery-bottom-controls {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 12px;
          margin-top: 13px;
          min-height: 12px;
        }

        .gallery-dots {
          display: flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 5px;
        }

        .gallery-dot {
          appearance: none;
          -webkit-appearance: none;

          width: 7px;
          height: 7px;
          min-width: 7px;

          padding: 0;
          border: 0;
          border-radius: 20px;

          background: #dfd1b9;
          cursor: pointer;

          transition:
            width 350ms ease,
            background 250ms ease;
        }

        .gallery-dot.active {
          width: 22px;
          background: var(--brand);
          box-shadow: 0 2px 6px rgba(99, 20, 36, 0.25);
        }

        .gallery-counter {
          color: var(--muted);
          font-size: 10px;
          font-weight: 700;
          font-variant-numeric: tabular-nums;
        }

        .gallery-counter-divider {
          color: #ba9148;
          padding: 0 2px;
        }

        /* =========================================
           MAP CARD (3D Raised Button + Recessed Address Box)
           ========================================= */

        .embedded-map-card {
          width: 100%;
          border-radius: 23px;
          padding: 16px;
          box-sizing: border-box;
          margin-bottom: 16px;
          text-align: left;
          overflow: hidden;
        }

        .map-card-header-link {
          text-decoration: none;
        }

        .map-card-header {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;

          font-family: "Playfair Display", Georgia, serif;
          font-size: 12px;
          font-weight: 700;
          color: var(--brand-dark);

          margin-bottom: 10px;
        }

        .map-iframe-container {
          width: 100%;
          border-radius: 14px;
          overflow: hidden;
          border: 1px solid var(--border);
          margin-bottom: 11px;
          box-shadow: 0 4px 12px rgba(48, 10, 19, 0.08);
        }

        .map-directions-link {
          position: relative;
          overflow: hidden;
          font-size: 11px;
          font-weight: 700;
          color: var(--brand);
          background: linear-gradient(
            180deg,
            #ffffff 0%,
            #faf2e5 56%,
            #f0dfc6 100%
          );
          border: 1px solid #dfc9a3;
          border-radius: 13px;
          padding: 11px;
          text-decoration: none;
          display: block;
          text-align: center;
          box-shadow:
            0 3px 0 #d4bc95,
            0 8px 16px rgba(48, 10, 19, 0.11),
            inset 0 1.5px 1.5px #ffffff;
          transition:
            transform 0.16s ease,
            border-color 0.16s ease,
            box-shadow 0.16s ease;
        }

        .map-directions-link:hover {
          transform: translateY(-2px);
          border-color: #bfa065;
          box-shadow:
            0 4px 0 #cab184,
            0 10px 20px rgba(48, 10, 19, 0.15),
            inset 0 1.5px 1.5px #ffffff;
        }

        .map-directions-link:active {
          transform: translateY(2px);
          box-shadow:
            0 1px 0 #d4bc95,
            0 3px 6px rgba(48, 10, 19, 0.1);
        }

        .address-highlight-box {
          background: linear-gradient(180deg, #faf4ea 0%, #fffdf9 100%);
          border-radius: 13px;
          padding: 12px;
          margin-bottom: 10px;
          border: 1px solid #e8dac4;
          box-shadow: inset 0 2px 5px rgba(48, 10, 19, 0.05);
        }

        .agency-clean-address {
          font-size: 11px;
          color: var(--ink);
          margin: 0;
          line-height: 1.6;
          text-align: center;
        }

        /* =========================================
           MINI FOOTER (3D Raised Badge)
           ========================================= */

        .mini-footer {
          width: 100%;
          display: flex;
          justify-content: center;
          margin-top: 2px;
        }

        .mini-footer-pill {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          flex-wrap: wrap;
          gap: 4px;

          padding: 6.5px 13px;

          border: 1px solid #e1d1b7;
          border-radius: 999px;
          background: linear-gradient(180deg, #ffffff 0%, #f8f1e5 100%);
          box-shadow:
            0 2px 0 #d9c6a7,
            0 5px 12px rgba(48, 10, 19, 0.08),
            inset 0 1px 0 #ffffff;

          font-size: 9px;
          color: var(--muted);
          line-height: 1.4;
        }

        .mini-footer-pill strong {
          color: var(--brand-dark);
          font-weight: 800;
        }

        .mini-footer-dot {
          color: var(--gold);
        }

        .mini-footer-pill a {
          color: var(--brand);
          font-weight: 800;
          text-decoration: none;
        }

        /* =========================================
           RESPONSIVE + ACCESSIBILITY
           ========================================= */

        @media (max-width: 360px) {
          .soft-luxury-viewport {
            padding: 10px 11px 24px;
          }

          .cafe-gallery-section {
            padding: 14px 10px 12px;
          }

          .gallery-title {
            font-size: 19px;
          }

          .gallery-image-frame {
            min-height: 190px;
          }

          .gallery-arrow {
            width: 30px;
            height: 30px;
          }

          .icon-disc {
            width: 44px;
            height: 44px;
          }

          .icon-tag {
            font-size: 9px;
          }

          .action-row-upper,
          .action-row-lower {
            gap: 4px;
          }
        }

        button,
        a {
          -webkit-tap-highlight-color: transparent;
        }

        button:focus-visible,
        a:focus-visible {
          outline: 3px solid #d4bc8e;
          outline-offset: 3px;
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            scroll-behavior: auto !important;
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>
    </main>
  );
}
