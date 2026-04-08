import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "solid" | "outline-white" | "solid-white";

type CommonProps = {
  variant?: Variant;
  className?: string;
  children: ReactNode;
};

type AnchorProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"a">, "className" | "children"> & {
    href: string;
  };

type ButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & {
    href?: undefined;
  };

export type PrimaryButtonProps = AnchorProps | ButtonProps;

const BASE =
  "inline-flex items-center justify-center px-[30px] py-[15px] font-medium text-base leading-[26px] transition-colors duration-200 rounded-none border-2";

const VARIANT_CLASSES: Record<Variant, string> = {
  solid:
    "bg-[#004AAD] text-white border-[#004AAD] hover:bg-[#003a87] hover:border-[#003a87]",
  "outline-white":
    "bg-transparent text-white border-white hover:bg-white hover:text-[#004AAD]",
  "solid-white":
    "bg-white text-[#004AAD] border-white hover:bg-[#004AAD] hover:text-white",
};

export function PrimaryButton(props: PrimaryButtonProps) {
  const { variant = "solid", className, children } = props;
  const classes = cn(BASE, VARIANT_CLASSES[variant], className);

  if ("href" in props && props.href !== undefined) {
    const { variant: _v, className: _c, children: _ch, ...rest } = props;
    void _v;
    void _c;
    void _ch;
    return (
      <a className={classes} {...rest}>
        {children}
      </a>
    );
  }

  const { variant: _v, className: _c, children: _ch, href: _h, ...rest } = props;
  void _v;
  void _c;
  void _ch;
  void _h;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
