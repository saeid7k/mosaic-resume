import ShowResponsive from "@/components/containers/ShowResponsive";
import CertificatesWidget from "@/components/widgets/CertificatesWidget";
import ConnectWidget from "@/components/widgets/ConnectWidget";
import ContactWidget from "@/components/widgets/ContactWidget";
import EducationWidget from "@/components/widgets/EducationWidget";
import ExperienceWidget from "@/components/widgets/ExperienceWidget";
import ProjectsWidget from "@/components/widgets/ProjectsWidget";
import ResumeWidget from "@/components/widgets/ResumeWidget";
import SkillsWidget from "@/components/widgets/SkillsWidget";
import TextWidget from "@/components/widgets/TextWidget";
import RESUME from "@/constants/resume";

function StyledCol({ children }: { children?: React.ReactNode }) {
  return <div className="flex flex-col gap-5">{children}</div>;
}

export default function Page() {

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 py-5"
    >
      <StyledCol>
        <TextWidget title="About" text={RESUME.about} collapsedHeight={165} />
        <ExperienceWidget />
        <EducationWidget />
      </StyledCol>
      <StyledCol>
        <SkillsWidget title="Tech Skills" skills={RESUME?.tech_skills ?? []} />
        <ResumeWidget />
        <ContactWidget />
        <ShowResponsive size="sm" show="below">
          <ConnectWidget />
        </ShowResponsive>
      </StyledCol>
      <StyledCol>
        <ProjectsWidget />
        <CertificatesWidget />
      </StyledCol>
    </div>
  );
}