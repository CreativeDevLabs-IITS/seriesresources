import { useLayoutEffect } from "react";
import { SectionProvider } from "./context/SectionContext";
import { useLenis } from "./hooks/useLenis";
import { ScrollTrigger } from "./lib/gsap";
import Nav from "./components/ui/Nav";
import Hero from "./components/sections/Hero";
import Introduction from "./components/sections/Introduction";
import HowItWorks from "./components/sections/HowItWorks";
import Chapters from "./components/sections/Chapters";
import Evolution from "./components/sections/Evolution";
import WebToday from "./components/sections/WebToday";
import Conclusion from "./components/sections/Conclusion";
import References from "./components/sections/References";

function AppShell() {
  useLenis();

  useLayoutEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, []);

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Introduction />
        <HowItWorks />
        <Chapters />
        <Evolution />
        <WebToday />
        <Conclusion />
        <References />
      </main>
    </>
  );
}

export default function App() {
  return (
    <SectionProvider>
      <AppShell />
    </SectionProvider>
  );
}
