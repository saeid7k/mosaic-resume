import facebookIcon from "@/app/assets/images/brands/facebook.svg";
import githubIcon from "@/app/assets/images/brands/github.svg";
import instagramIcon from "@/app/assets/images/brands/instagram.svg";
import linkedinIcon from "@/app/assets/images/brands/linkedin.svg";
import xIcon from "@/app/assets/images/brands/x.svg";
import BIO from "@/constants/bio";
import Image from "next/image";
import FlexBox from "../containers/FlexBox";
import { buttonVariants } from "../ui/button";

function SocialLinks() {

  const renderIcon = (key: string) => {
    const sizeProps = { width: 16, height: 16 };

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

  return (
    <FlexBox
      gap={0}
      className="border rounded-lg h-8 px-1"
    >
      <div className="text-sm text-muted-foreground font-light me-1">Connect:</div>
      {Object.entries(BIO.social).map(([key, value]) => (
        <a
          key={key}
          href={value}
          target="_blank"
          rel="noopener noreferrer"
          className={buttonVariants({ size: 'icon-sm', variant: 'ghost' })}
        >
          {renderIcon(key)}
        </a>
      ))}
    </FlexBox>
  );
}

export default SocialLinks;