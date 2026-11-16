import { isValidUrl, prependUrlProtocol } from "@/Utils/stringHelper";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

type Props = {
  href: string,
  children?: React.ReactNode
};

function StyledLink({ href, children }: Props) {
  return (
    <Link
      href={isValidUrl(href) ? href : prependUrlProtocol(href)}
      target="_blank"
      className="text-sm flex items-center gap-0 hover:gap-1 transition-all"
    >
      {children ?? (isValidUrl(href) ? new URL(href).hostname : href)}
      <ArrowUpRight size={16} />
    </Link>
  )
}

export default StyledLink;