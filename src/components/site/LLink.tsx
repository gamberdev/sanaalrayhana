import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

import { localPath, useLang, type StaticPath } from "@/lib/i18n";

type Common = { className?: string; children: ReactNode; onClick?: () => void };

function rest({ className, onClick }: Common) {
  return { ...(className ? { className } : {}), ...(onClick ? { onClick } : {}) };
}

/** Link to a public page in the visitor's current language. */
export function LLink({ to, ...props }: Common & { to: StaticPath }) {
  const lang = useLang();
  return (
    <Link to={localPath(to, lang)} {...rest(props)}>
      {props.children}
    </Link>
  );
}

export function ServiceLink({ slug, ...props }: Common & { slug: string }) {
  const lang = useLang();
  return lang === "en" ? (
    <Link to="/en/services/$slug" params={{ slug }} {...rest(props)}>
      {props.children}
    </Link>
  ) : (
    <Link to="/services/$slug" params={{ slug }} {...rest(props)}>
      {props.children}
    </Link>
  );
}

export function IndustryLink({ slug, ...props }: Common & { slug: string }) {
  const lang = useLang();
  return lang === "en" ? (
    <Link to="/en/industries/$slug" params={{ slug }} {...rest(props)}>
      {props.children}
    </Link>
  ) : (
    <Link to="/industries/$slug" params={{ slug }} {...rest(props)}>
      {props.children}
    </Link>
  );
}
