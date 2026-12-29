import Link from "next/link";

const styles = {
  /** The one main action on a view. */
  primary: "bg-ember text-ink hover:bg-ember-bright",
  /** A second choice beside a primary action. */
  outline: "border border-line-strong text-bone hover:border-bone",
  /** For orange fields. */
  ink: "bg-ink text-bone hover:bg-surface-raised",
  /** Second choice on orange fields. */
  inkOutline: "border border-ink text-ink hover:bg-ink hover:text-bone",
} as const;

export type ActionVariant = keyof typeof styles;

export function actionClass(variant: ActionVariant = "primary", className = "") {
  return `inline-flex min-h-12 items-center justify-center rounded-sm px-6 py-3 text-center font-medium leading-tight transition-colors duration-200 ${styles[variant]} ${className}`;
}

interface ActionProps {
  href: string;
  children: React.ReactNode;
  variant?: ActionVariant;
  className?: string;
}

/** Link styled as a button. Handles mail and phone links as plain anchors. */
export function Action({ href, children, variant, className }: ActionProps) {
  const classes = actionClass(variant, className);
  return /^(https?:|mailto:|tel:)/.test(href) ? (
    <a href={href} className={classes}>{children}</a>
  ) : (
    <Link href={href} className={classes}>{children}</Link>
  );
}
