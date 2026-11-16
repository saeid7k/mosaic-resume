import MainHeader from "@/components/layout/MainHeader";
import MainFooter from "@/components/layout/MainFooter";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MainHeader />
      <main
        className="page-section grow"
      >
        {children}
      </main>
      <MainFooter />
    </>
  );
}