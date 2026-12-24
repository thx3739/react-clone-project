import AiDigest from "../components/ai-digest/AiDigest";
import Hero from "../components/hero/Hero";
import QuickMenu from "../components/quick-menu/QuickMenu";

function MainPage() {
  return (
    <main className="pt-header">
      <Hero />
      <QuickMenu />
      <AiDigest />
    </main>
  );
}

export default MainPage;
