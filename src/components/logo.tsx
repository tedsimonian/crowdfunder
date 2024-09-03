import React from "react";
import Image from "next/image";
import Link from "next/link";

type LinkProps = { link?: false; href?: never } | { link: true; href: string };

type LogoProps = {
  width?: number;
  height?: number;
} & LinkProps;

const Logo = (props: LogoProps) => {
  if (props.link) {
    return (
      <Link href={props.href} passHref>
        <a>
          <Image
            className="cursor-pointer"
            src="https://tailwindui.com/img/logos/workflow-mark-indigo-600.svg"
            alt="logo"
            width={props.width ?? 50}
            height={props.height ?? 50}
          />
        </a>
      </Link>
    );
  } else {
    return (
      <Image
        src="https://tailwindui.com/img/logos/workflow-mark-indigo-600.svg"
        alt="logo"
        width={props.width ?? 50}
        height={props.height ?? 50}
      />
    );
  }
};

export default Logo;
