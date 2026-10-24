import AboutWidget from "@/components/Widgets/AboutWidget";
import ExperienceWidget from "@/components/Widgets/ExperienceWidget";
import EducationWidget from "@/components/Widgets/EducationWidget";

function StyledCol({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-3">{children}</div>;
}

export default function Page() {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 py-5"
    >
      <StyledCol>
        <AboutWidget />
        <ExperienceWidget />
        <EducationWidget />
      </StyledCol>
    </div>
  );
}