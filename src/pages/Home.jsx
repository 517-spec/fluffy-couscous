import { HeroSection } from "../components/HeroSection";
export function Home() {
  return (
    <div className="bg-background text-foreground overflow-x-hidden">
      {/* {Main Content} */}
      <main>
        <HeroSection />
      </main>
    </div>
  );
}
