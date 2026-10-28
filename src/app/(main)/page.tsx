import EducationWidget from "@/components/Widgets/EducationWidget";
import ExperienceWidget from "@/components/Widgets/ExperienceWidget";
import SkillsWidget from "@/components/Widgets/SkillsWidget";
import TextWidget from "@/components/Widgets/TextWidget";
import RESUME from "@/constants/resume";

function StyledCol({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-col gap-3">{children}</div>;
}

export default function Page() {
  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 py-5"
    >
      <StyledCol>
        <TextWidget title="About" text={RESUME.about} />
        <ExperienceWidget />
        <EducationWidget />
      </StyledCol>
      <StyledCol>
        <SkillsWidget title="Tech Skills" skills={RESUME?.tech_skills ?? []} />
      </StyledCol>
    </div>
  );
}