import ResponsiveWidgetGrid from "@/components/containers/ResponsiveWidgetGrid";
import CertificatesWidget from "@/components/widgets/CertificatesWidget";
import ClockWidget from "@/components/widgets/ClockWidget/ClockWidget";
import ConnectWidget from "@/components/widgets/ConnectWidget";
import ContactWidget from "@/components/widgets/ContactWidget";
import EducationWidget from "@/components/widgets/EducationWidget";
import ExperienceWidget from "@/components/widgets/ExperienceWidget";
import ProjectsWidget from "@/components/widgets/ProjectsWidget";
import ResumeWidget from "@/components/widgets/ResumeWidget";
import ServicesWidget from "@/components/widgets/ServicesWidget";
import SkillsWidget from "@/components/widgets/SkillsWidget";
import StatusWidget from "@/components/widgets/StatusWidget";
import TextWidget from "@/components/widgets/TextWidget";
import RESUME from "@/constants/resume";

export default function Page() {
  return (
    <ResponsiveWidgetGrid
      blocks={[
        {
          id: "about",
          order: { one: 1, two: 1, three: 1 },
          content: <TextWidget title="About" text={RESUME.about} collapsedHeight={165} />,
        },
        {
          id: "services",
          order: { one: 6, two: 7, three: 7 },
          content: <ServicesWidget />,
        },
        {
          id: "projects",
          order: { one: 2, two: 2, three: 2 },
          content: <ProjectsWidget />,
        },
        {
          id: "experience",
          order: { one: 3, two: 3, three: 6 },
          content: <ExperienceWidget />,
        },
        {
          id: "skills",
          order: { one: 5, two: 4, three: 4 },
          content: <SkillsWidget title="Tech Skills" skills={RESUME?.tech_skills ?? []} />,
        },
        {
          id: "resume",
          order: { one: 8, two: 8, three: 5 },
          content: <ResumeWidget />,
        },
        {
          id: "education",
          order: { one: 4, two: 5, three: 9 },
          content: <EducationWidget />,
        },
        {
          id: "contact",
          order: { one: 10, two: 9, three: 10 },
          content: <ContactWidget />,
        },
        {
          id: "clock",
          order: { one: 9, two: 11, three: 3 },
          content: <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <ClockWidget />
            <StatusWidget />
          </div> 
        },
        {
          id: "certificates",
          order: { one: 7, two: 6, three: 8 },
          content: <CertificatesWidget />,
        },
        {
          id: "connect",
          order: { one: 11, two: null, three: null },
          content: <ConnectWidget />,
        },
      ]}
    />
  );
}
