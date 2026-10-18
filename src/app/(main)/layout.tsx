import MainHeader from "@/components/layout/MainHeader";

export default function MainLayout({ children }: LayoutProps<'/'>) {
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