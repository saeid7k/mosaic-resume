import RESUME from "@/constants/resume";
import WidgetCard from "../containers/WidgetCard";

function AboutWidget() {

  const paragraphs = RESUME.about.split('\n');

  return (
    <WidgetCard
      title="About"
      expandable
    >
      {paragraphs.map((paragraph, index) => (
        <p key={index}>{paragraph}</p>
      ))}
    </WidgetCard>
  )
}

export default AboutWidget;