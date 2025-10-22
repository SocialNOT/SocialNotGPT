import AnimatedHeader from "@/components/animated-header";
import { MainLayout } from "@/components/main-layout";
import { Suspense } from "react";

export default function Home() {
  return (
    <div className="flex flex-col h-screen overflow-hidden bg-background">
      <header className="hidden md:block flex-shrink-0">
        <Suspense fallback={<div className="w-full h-32 bg-background" />}>
          <AnimatedHeader />
        </Suspense>
      </header>
      <main className="flex-grow overflow-hidden">
        <MainLayout />
      </main>
    </div>
  );
}