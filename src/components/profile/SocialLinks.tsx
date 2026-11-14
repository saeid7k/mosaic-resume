import facebookIcon from "@/app/assets/images/brands/facebook.svg";
import githubIcon from "@/app/assets/images/brands/github.svg";
import instagramIcon from "@/app/assets/images/brands/instagram.svg";
import linkedinIcon from "@/app/assets/images/brands/linkedin.svg";
import xIcon from "@/app/assets/images/brands/x.svg";
import BIO from "@/constants/bio";
import { cn } from "cn";
import Image from "next/image";
import FlexBox from "../containers/FlexBox";
import { Button } from "../ui/button";

type Props = {
  showTitle?: boolean;
  bordered?: boolean;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  fullWidth?: boolean;
  showSocialNames?: boolean;
  className?: string;
};

function SocialLinks({
  showTitle = true,
  bordered = false,
  size = 'sm',
  fullWidth = false,
  showSocialNames = false,
  className,
}: Props) {

  const iconSizeMap = {
    xs: 12,
    sm: 16,
    md: 20,
    lg: 24,
    xl: 32,
  };

  const renderIcon = (key: string) => {
    const sizeProps = {
      width: iconSizeMap[size],
      height: iconSizeMap[size]
    };
    switch (key) {
      case "linkedin":
        return <Image src={linkedinIcon} alt="LinkedIn" {...sizeProps} />;
      case "github":
        return <Image src={githubIcon} alt="GitHub" {...sizeProps} className="dark:invert" />;
      case "x":
        return <Image src={xIcon} alt="X" {...sizeProps} className="dark:invert" />;
      case "facebook":
        return <Image src={facebookIcon} alt="Facebook" {...sizeProps} />;
      case "instagram":
        return <Image src={instagramIcon} alt="Instagram" {...sizeProps} />;
      default:
        return <span>{key.charAt(0).toUpperCase()}</span>;
    }
  };

  const buttonSizeClasses = {
    xs: 'p-1',
    sm: 'p-1',
    md: 'p-2',
    lg: 'p-2',
    xl: 'p-2',
  } as const;

  return (
    <FlexBox
      gap={fullWidth ? 1 : 0}
      justify={fullWidth ? "evenly" : "start"}
      className={cn(
        "rounded-lg px-1",
        bordered && "border",
        fullWidth && "w-full",
        className
      )}
    >
      {showTitle && (
        <div className="text-sm text-muted-foreground font-light me-1">Connect:</div>
      )}
      {Object.entries(BIO.social).map(([key, value]) => (
        <div
          key={key}
          className="flex flex-col items-center"
        >
          <a
            href={value}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant={"ghost"}
              className={cn(buttonSizeClasses[size], 'h-max w-max')}
            >
              {renderIcon(key)}
            </Button>
          </a>
          {showSocialNames && <div className="text-muted-foreground mt-1 text-center">{key.charAt(0).toUpperCase() + key.slice(1)}</div>}
        </div>
      ))}
    </FlexBox>
  );
}

export default SocialLinks;