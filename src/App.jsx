import { useEffect, useLayoutEffect, useState } from "react";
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
import QuizPage from "./pages/QuizPage";
import AnswerKeyPage from "./pages/AnswerKeyPage";

function getRoute() {
  const hash = window.location.hash.replace(/^#\/?/, "");
  if (hash.startsWith("answer-key")) return "answer-key";
  if (hash.startsWith("quiz")) return "quiz";
  return "home";
}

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
  const [route, setRoute] = useState(getRoute());

  useEffect(() => {
    const onHashChange = () => setRoute(getRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  if (route === "quiz") return <QuizPage />;
  if (route === "answer-key") return <AnswerKeyPage />;

  return (
    <SectionProvider>
      <AppShell />
    </SectionProvider>
  );
}
