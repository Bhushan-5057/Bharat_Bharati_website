"use client";

import { useEffect, useState } from "react";
import Header from "./header/Header";
import Footer from "./Footer/Footer";
import SocialIcons from "./SocialIcons/SocialIcons";

export default function LayoutWrapper({ children }: { children: React.ReactNode }) {
  const [isNotFound, setIsNotFound] = useState(false);

  useEffect(() => {
    const notFoundElement = document.querySelector("[data-not-found]");
    setIsNotFound(!!notFoundElement);
  }, [children]);

  if (isNotFound) {
    return <>{children}</>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-cream">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header />
      <main id="main-content" className="flex-grow">
        {children}
      </main>
      <SocialIcons />
      <Footer />
    </div>
  );
}
