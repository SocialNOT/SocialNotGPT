import AnimatedHeader from "@/components/animated-header";
import { MainLayout } from "@/components/main-layout";
import { Suspense } from "react";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Suspense fallback={<div className="w-full h-96 bg-background" />}>
        <AnimatedHeader />
      </Suspense>
      <main className="flex-grow">
        <MainLayout />
      </main>
    </div>
  );
}
