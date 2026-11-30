'use client';

import { getBrandImageSrc } from "@/constants/images";
import RESUME from "@/constants/resume";
import { useElementSizes } from "@/hooks/useElementSizes";
import { Divider, Image } from "antd";
import { cn } from "cn";
import { PackageOpen } from "lucide-react";
import { useTheme } from "next-themes";
import NextImage from "next/image";
import Link from "next/link";
import { Fragment, Suspense } from "react";
import WidgetCard from "../containers/WidgetCard";
import Chips from "../customUi/Chips";
import StyledLink from "../customUi/StyledLink";

function ProjectsWidget() {

  const { theme } = useTheme();
  const [wrapperRef, wrapperHeight, wrapperWidth] = useElementSizes<HTMLDivElement>();

  const renderChipsRow = (project: typeof RESUME.projects[number]) => (
    <div className="flex flex-nowrap w-max ms-1">
      {project.tech.map((tech, techIndex) => (
        <Chips
          key={techIndex}
          icon={getBrandImageSrc(tech, theme)}
          title={tech}
          slidingTitle
          color='light'
          size="sm"
          border
          className="-mx-1 hover:mx-0 bg-stone-100 dark:bg-stone-800 grayscale-100 hover:grayscale-0"
        />
      ))}
    </div>
  )

  return (
    <WidgetCard
      title="Projects"
      ref={wrapperRef}
      expandable
      collapsedHeight={374}
    >
      <div className="flex flex-col gap-3">
        {RESUME.projects.map((project, index) => (
          <Fragment key={index}>
            <div className="flex flex-col gap-1">
              <div
                className={cn(
                  "grid gap-2 grid-cols-[auto_1fr]"
                )}
              >
                {project.cover ? (
                  <Suspense fallback={<div className="w-25 h-20 border rounded" />}>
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
                  </Suspense>
                ) : (
                  <div className="flex items-center justify-center w-25 h-25 border rounded">
                    <PackageOpen size={50} strokeWidth={1} className="text-muted" />
                  </div>
                )}
                <div>
                  <h3 className="font-semibold tracking-wide">{project.name}</h3>
                  <p>{project.title}</p>
                  {wrapperWidth && wrapperWidth > 390 && renderChipsRow(project)}
                </div>
              </div>
              {wrapperWidth && wrapperWidth <= 390 && renderChipsRow(project)}
              <div className="flex justify-between">
                <StyledLink href={project.url} />
                {project.github && (
                  <Link
                    href={project.github ?? "#"}
                    target="_blank"
                    className="text-xs font-mono text-foreground flex items-center gap-1"
                  >
                    <NextImage src={getBrandImageSrc("github", theme)} alt="GitHub" width={16} height={16} />
                    Source
                  </Link>
                )}
              </div>
            </div>
            {index < RESUME.projects.length - 1 && 
              <Suspense fallback={<div className="w-full border-t border-dashed" />}>
                <Divider variant="dashed" style={{ margin: '0' }} />
              </Suspense>
            }
          </Fragment>
        ))}
      </div>
    </WidgetCard>
  )
}

export default ProjectsWidget;