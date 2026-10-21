import MainHeader from "@/components/layout/MainHeader";

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <MainHeader />
      <main
        className="page-section grow"
      >
        {children}
      </main>
      <footer className="page-section">
        <p>Main Layout Footer</p>
      </footer>
    </>
  );
}