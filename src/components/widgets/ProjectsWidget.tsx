'use client';

import { getBrandImageSrc } from "@/constants/images";
import RESUME from "@/constants/resume";
import { Divider, Image } from "antd";
import { PackageOpen } from "lucide-react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { Fragment } from "react";
import WidgetCard from "../containers/WidgetCard";
import StyledLink from "../customUi/StyledLink";

function ProjectsWidget() {

  const { theme } = useTheme();

  return (
    <WidgetCard
      title="Projects"
      // expandable
    >
      <div className="flex flex-col gap-3">
        {RESUME.projects.map((project, index) => (
          <Fragment key={index}>
            <div className="flex flex-col gap-1">
              <div
                className="flex gap-2"
              >
                {project.cover ? (
                  <Image
                    src={project.cover?.src}
                    alt={project.name}
                    width={100}
                    height={80}
                    className="border rounded object-cover"
                    classNames={{
                      cover: 'rounded'
                    }}
                  />
                ) : (
                  <div className="flex items-center justify-center w-25 h-25 border rounded">
                    <PackageOpen size={50} strokeWidth={1} className="text-muted" />
                  </div>
                )}
                <div>
                  <h3 className="font-semibold tracking-wide">{project.name}</h3>
                  <p>{project.title}</p>
                </div>
              </div>
              <div className="flex justify-between">
                <StyledLink href={project.url} />
                {project.github && (
                  <Link
                    href={project.github ?? "#"}
                    target="_blank"
                    className="text-xs font-mono text-foreground flex items-center gap-1"
                  >
                    <img src={getBrandImageSrc("github", theme)} alt="GitHub" width={16} height={16} />
                    GitHub
                  </Link>
                )}
              </div>
            </div>
            {index < RESUME.projects.length - 1 && <Divider variant="dashed" style={{ margin: '0' }} />}
          </Fragment>
        ))}
      </div>
    </WidgetCard>
  )
}

export default ProjectsWidget;