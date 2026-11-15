import antDesign from "@/app/assets/images/brands/ant-design.svg";
import css from "@/app/assets/images/brands/css.svg";
import docker from "@/app/assets/images/brands/docker.svg";
import git from "@/app/assets/images/brands/git.svg";
import githubDark from "@/app/assets/images/brands/github-dark.svg";
import github from "@/app/assets/images/brands/github.svg";
import html from "@/app/assets/images/brands/html.svg";
import javascript from "@/app/assets/images/brands/javascript.svg";
import laravel from "@/app/assets/images/brands/laravel.svg";
import linux from "@/app/assets/images/brands/linux.svg";
import mongodb from "@/app/assets/images/brands/mongodb.svg";
import mysql from "@/app/assets/images/brands/mysql.svg";
import nextjs from "@/app/assets/images/brands/nextjs.svg";
import phpDark from "@/app/assets/images/brands/php-dark.svg";
import php from "@/app/assets/images/brands/php.svg";
import react from "@/app/assets/images/brands/react.svg";
import tailwindCss from "@/app/assets/images/brands/tailwind-css.svg";
import telegram from "@/app/assets/images/brands/telegram.svg";
import typescript from "@/app/assets/images/brands/typescript.svg";
import whatsapp from "@/app/assets/images/brands/whatsapp.svg";
import woocommerce from "@/app/assets/images/brands/woocommerce.svg";
import wordpress from "@/app/assets/images/brands/wordpress.svg";
import lodash from "lodash";

const IMAGES = {
  avatar: "/images/avatar.png",
  brands: {
    php,
    laravel,
    html,
    css,
    javascript,
    typescript,
    react,
    nextjs,
    tailwindCss,
    mysql,
    mongodb,
    linux,
    wordpress,
    git,
    github,
    docker,
    woocommerce,
    whatsapp,
    telegram,
    antDesign,
    dark: {
      php: phpDark,
      github: githubDark
    }
  },
};

function toKey(brand: string) {
  return lodash.camelCase(brand.toLowerCase().replaceAll(".", ""));
}

function getBrandImageSrc(brand: string, theme?: string): string {
  if (theme === "dark") {
    return (IMAGES.brands.dark as any)[toKey(brand)]?.src ?? (IMAGES.brands as any)[toKey(brand)]?.src ?? '';
  }
  return (IMAGES.brands as any)[toKey(brand)]?.src ?? '';
}

export { IMAGES as default, getBrandImageSrc };
