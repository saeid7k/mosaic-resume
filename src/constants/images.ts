import type { StaticImageData } from "next/image";
import php from "@/app/assets/images/brands/php.svg";
import phpDark from "@/app/assets/images/brands/php-dark.svg";
import laravel from "@/app/assets/images/brands/laravel.svg";
import html from "@/app/assets/images/brands/html.svg";
import css from "@/app/assets/images/brands/css.svg";
import javascript from "@/app/assets/images/brands/javascript.svg";
import typescript from "@/app/assets/images/brands/typescript.svg";
import react from "@/app/assets/images/brands/react.svg";
import nextjs from "@/app/assets/images/brands/nextjs.svg";
import tailwindCss from "@/app/assets/images/brands/tailwind-css.svg";
import mysql from "@/app/assets/images/brands/mysql.svg";
import mongodb from "@/app/assets/images/brands/mongodb.svg";
import linux from "@/app/assets/images/brands/linux.svg";
import wordpress from "@/app/assets/images/brands/wordpress.svg";
import git from "@/app/assets/images/brands/git.svg";
import docker from "@/app/assets/images/brands/docker.svg";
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

type brandElementType = Record<string, StaticImageData | Record<string, StaticImageData>>;

function getBrandDarkImage(brand: string) {
  return (IMAGES.brands.dark as brandElementType)[toKey(brand)];
}

function getBrandImage(brand: string) {
  return (IMAGES.brands as brandElementType)[toKey(brand)];
}

export { IMAGES as default, getBrandImage, getBrandDarkImage };
