import MainHeader from "@/components/layout/MainHeader";
import MainFooter from "@/components/layout/MainFooter";
import { io } from "next/cache";
import { Suspense } from "react";

async function CurrentYear() {
  await io();
  return new Date().getFullYear();
}

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MainHeader />
      <main
        className="page-section grow"
      >
        {children}
      </main>
      <MainFooter year={<Suspense fallback="2026"><CurrentYear /></Suspense>} />
    </>
  );
}