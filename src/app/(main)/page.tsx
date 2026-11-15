import ResponsiveWidgetGrid from "@/components/containers/ResponsiveWidgetGrid";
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

export default function Page() {
  return (
    <ResponsiveWidgetGrid
      widgets={[
        {
          id: "about",
          order: { one: 1, two: 1, three: 1 },
          content: <TextWidget title="About" text={RESUME.about} collapsedHeight={165} />,
        },
        {
          id: "experience",
          order: { one: 3, two: 3, three: 3 },
          content: <ExperienceWidget />,
        },
        {
          id: "education",
          order: { one: 4, two: 5, three: 6 },
          content: <EducationWidget />,
        },
        {
          id: "skills",
          order: { one: 5, two: 4, three: 4 },
          content: <SkillsWidget title="Tech Skills" skills={RESUME?.tech_skills ?? []} />,
        },
        {
          id: "resume",
          order: { one: 7, two: 8, three: 5 },
          content: <ResumeWidget />,
        },
        {
          id: "contact",
          order: { one: 8, two: 7, three: 7 },
          content: <ContactWidget />,
        },
        {
          id: "connect",
          order: { one: 9, two: null, three: null },
          content: <ConnectWidget />,
        },
        {
          id: "projects",
          order: { one: 2, two: 2, three: 2 },
          content: <ProjectsWidget />,
        },
        {
          id: "certificates",
          order: { one: 6, two: 6, three: 9 },
          content: <CertificatesWidget />,
        },
        {
          id: "empty",
          order: { one: 10, two: 9, three: 8 },
          content: null,
        },
      ]}
    />
  );
}
