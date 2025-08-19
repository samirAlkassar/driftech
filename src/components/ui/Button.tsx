import { cva } from "class-variance-authority";
import type { VariantProps } from "class-variance-authority";
import {twMerge} from "tailwind-merge"

interface buttonClasses extends VariantProps<typeof buttonClasses> {
    children: React.ReactNode;
    href?: string;
    onClick?: () => void;
    className?: string;
    type?: "button" | "submit" | "reset"  | undefined;
    disabled?: boolean
}

const buttonClasses = cva("text-white rounded-lg cursor-pointer transition-transform duration-100", {
    variants: {
        variant: {
            primary: "bg-primary font-inter hover:bg-primary-hover active:scale-95",
            ghost: "bg-transparent font-inter outline-offwhite-warm outline-[1.5px] active:scale-95",
        },
        size: {
            small: "p-3 text-lg",
            medium: "py-[10px] px-[12px] text-base/[15px] tracking-wide",
            large: "lg:px-12 lg:py-3 lg:font-medium lg:text-lg px-10 py-3 sm:text-md text-sm tracking-wider",
        },
    },
    defaultVariants: {
        variant: "primary",
        size: "medium",
    },
}
)

export const  Button = ({children,type = "button" ,disabled=false, href, variant, size, onClick, className}: buttonClasses) => {
    if (href) {
        return (
            <a href={href} className={twMerge("font-medium text-base tracking-[0px] underline py-3 px-6", className)}>
            {children}
            </a>
        );
    }
    return (
        <button type={type} disabled={disabled} onClick={onClick} className={twMerge(buttonClasses({ variant, size }), className)}>
            {children}
        </button>
    );
}