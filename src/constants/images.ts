import type { StaticImageData } from "next/image";
import php from "@/app/images/brands/php.svg";
import phpDark from "@/app/images/brands/php-dark.svg";
import laravel from "@/app/images/brands/laravel.svg";
import html from "@/app/images/brands/html.svg";
import css from "@/app/images/brands/css.svg";
import javascript from "@/app/images/brands/javascript.svg";
import typescript from "@/app/images/brands/typescript.svg";
import react from "@/app/images/brands/react.svg";
import nextjs from "@/app/images/brands/nextjs.svg";
import tailwindCss from "@/app/images/brands/tailwind-css.svg";
import mysql from "@/app/images/brands/mysql.svg";
import mongodb from "@/app/images/brands/mongodb.svg";
import linux from "@/app/images/brands/linux.svg";
import wordpress from "@/app/images/brands/wordpress.svg";
import git from "@/app/images/brands/git.svg";
import docker from "@/app/images/brands/docker.svg";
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
    docker,
    dark: {
      php: phpDark
    }
  },
};

function toKey(brand: string) {
  return lodash.camelCase(brand.toLowerCase().replaceAll(".", ""));
}

function getBrandDarkImage(brand: string) {
  return (IMAGES.brands.dark as Record<string, StaticImageData>)[toKey(brand)];
}

function getBrandImage(brand: string) {
  return (IMAGES.brands as Record<string, StaticImageData | Record<string, StaticImageData>>)[toKey(brand)];
}

export { IMAGES as default, getBrandImage, getBrandDarkImage };
