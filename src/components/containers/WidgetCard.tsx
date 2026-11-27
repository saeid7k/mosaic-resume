'use client';

import { useElementSizes } from "@/hooks/useElementSizes";
import { cn } from "cn";
import { ChevronsDownUp, ChevronsUpDown } from "lucide-react";
import { ComponentPropsWithRef, useState } from "react";
import { Button } from "../ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "../ui/card";
import FlexBox from "./FlexBox";

type Props = {
  title?: React.ReactNode,
  hint?: React.ReactNode,
  action?: React.ReactNode,
  expandable?: boolean,
  collapsedHeight?: number,
  className?: string,
  children?: React.ReactNode
} & Omit<ComponentPropsWithRef<'div'>, 'title'>

function WidgetCard({
  title,
  hint,
  action,
  expandable = false,
  collapsedHeight = 150,
  className,
  children,
  ...props
}: Props) {

  const [isExpanded, setIsExpanded] = useState(false);
  const [innerRef, fullHeight] = useElementSizes<HTMLDivElement>();

  return (
    <Card
      size="sm"
      className={cn("rounded-md", className)}
      {...props}
    >
      <CardHeader
        className="border-b !pb-1 items-center"
      >
        <CardTitle>
          {title}
          {hint && <span className="text-xs font-normal text-muted-foreground ms-3">{hint}</span>}
        </CardTitle>
        <CardAction>
          <FlexBox>
            {expandable && (
              <Button
                variant={"ghost"}
                size={"icon-xs"}
                onClick={() => setIsExpanded(!isExpanded)}
              >
                {isExpanded ? <ChevronsDownUp /> : <ChevronsUpDown />}
              </Button>
            )}
            <div>{action}</div>
          </FlexBox>
        </CardAction>
      </CardHeader>
      <CardContent
        className={cn(
          "font-light whitespace-pre-wrap",
          expandable ? 'overflow-auto no-scrollbar scroll-fade' : ''
        )}
        style={{
          maxHeight: !expandable
            ? undefined
            : isExpanded
              ? fullHeight === undefined ? undefined : `${fullHeight}px`
              : `${collapsedHeight}px`,
          transition: 'max-height 0.5s ease'
        }}
      >
        <div ref={innerRef}>{children}</div>
      </CardContent>
    </Card>
  )
}

export default WidgetCard;