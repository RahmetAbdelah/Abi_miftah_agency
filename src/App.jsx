import React, { useEffect, useState } from "react";
import Header from "./components/layout/Header.jsx";
import Footer from "./components/layout/Footer.jsx";
import AboutSection from "./sections/about/AboutSection.jsx";
import ContactSection from "./sections/contact/ContactSection.jsx";
import GlobalReachSection from "./sections/global-reach/GlobalReachSection.jsx";
import HeroSection from "./sections/home/HeroSection.jsx";
import RecruitmentProcessSection from "./sections/recruitment-process/RecruitmentProcessSection.jsx";
import ServicesSection from "./sections/services/ServicesSection.jsx";
import TestimonialsSection from "./sections/testimonials/TestimonialsSection.jsx";
import TrainingSection from "./sections/training/TrainingSection.jsx";
import WorkerWelfareSection from "./sections/worker-welfare/WorkerWelfareSection.jsx";
import contentByLanguage from "./data/content.js";

function getInitialLanguage() {
  try {
    const saved = window.localStorage.getItem("abi-miftah-language");
    return saved && contentByLanguage[saved] ? saved : "en";
  } catch {
    return "en";
  }
}

export default function App() {
  const [language, setLanguage] = useState(getInitialLanguage);
  const content = contentByLanguage[language];

  useEffect(() => {
    document.documentElement.lang = content.language;
    document.documentElement.dir = content.direction;
    document.title = language === "ar"
      ? "شركة أبي مفتاح للقوى العاملة | توظيف عالمي أخلاقي"
      : language === "am"
        ? "አቢ ሚፍታህ | ሥነ ምግባራዊ ዓለም አቀፍ ቅጥር"
        : "Abi Miftah Manpower Company | Ethical Global Recruitment";
    try {
      window.localStorage.setItem("abi-miftah-language", language);
    } catch {
      // The language switch remains usable when browser storage is unavailable.
    }
  }, [content, language]);

  const changeLanguage = (nextLanguage) => {
    if (contentByLanguage[nextLanguage]) setLanguage(nextLanguage);
  };

  return (
    <>
      <Header content={content} language={language} onLanguageChange={changeLanguage} />
      <main>
        <HeroSection content={content} />
        <AboutSection content={content} />
        <ServicesSection content={content} />
        <TestimonialsSection content={content} />
        <GlobalReachSection content={content} />
        <RecruitmentProcessSection content={content} />
        <TrainingSection content={content} />
        <WorkerWelfareSection content={content} />
        <ContactSection content={content} />
      </main>
      <Footer content={content} onLanguageChange={changeLanguage} />
      <a className="back-to-top" href="#home" aria-label={content.footer.backToTop}>↑</a>
    </>
  );
}
