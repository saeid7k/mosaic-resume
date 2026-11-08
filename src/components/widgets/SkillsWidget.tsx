'use client';

import { getBrandImageSrc } from "@/constants/images";
import { useTheme } from "next-themes";
import { ReactNode } from "react";
import FlexBox from "../containers/FlexBox";
import WidgetCard from "../containers/WidgetCard";
import Chips from "../customUi/Chips";

type Props = {
  title?: string | ReactNode
  skills: string[];
};

function SkillsWidget({ title, skills }: Props) {

  const { theme } = useTheme();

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
              icon={getBrandImageSrc(skill, theme)}
            />
          )
        })}
      </FlexBox>
    </WidgetCard>
  )
}

export default SkillsWidget;