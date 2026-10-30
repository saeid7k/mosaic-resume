import { getBrandDarkImage, getBrandImage } from "@/constants/images";
import type { StaticImageData } from "next/image";
import { ReactNode } from "react";
import FlexBox from "../containers/FlexBox";
import WidgetCard from "../containers/WidgetCard";
import Chips from "../CustomUi/Chips";

type Props = {
  title?: string | ReactNode
  skills: string[];
};

function SkillsWidget({ title, skills }: Props) {

  return (
    <WidgetCard
      title={title ?? "Skills"}
    >
      <FlexBox >
        {skills.map((skill, index) => {
          return (
            <Chips
              key={index}
              title={skill}
              color='light'
              size="sm"
              border
              icon={getBrandImage(skill) as StaticImageData | undefined}
              iconDark={getBrandDarkImage(skill) as StaticImageData | undefined}
            />
          )
        })}
      </FlexBox>
    </WidgetCard>
  )
}

export default SkillsWidget;