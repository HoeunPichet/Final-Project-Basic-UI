import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
<<<<<<< HEAD
    "inline-flex items-center justify-center gap-3 text-[1rem]  leading-[1.25rem] cursor-pointer whitespace-nowrap rounded-sm px-4 transition-all disabled:pointer-events-none disabled:opacity-50 shrink-0 [&_svg]:shrink-0 outline-none",
=======
    "inline-flex items-center justify-center gap-3 text-[1rem] font-bold leading-[1.25rem] cursor-pointer whitespace-nowrap rounded-md px-4 transition-all disabled:pointer-events-none disabled:opacity-50 shrink-0 [&_svg]:shrink-0 outline-none",
>>>>>>> 014bbe359551b301ebba5f2dd909c22ee1d33b60
    {
        variants: {
            variant: {
                default: "bg-primary-700 text-white hover:bg-primary-800",
                outline: "border-2 border-primary-700 bg-white text-primary-700 hover:text-white hover:bg-primary-700",
                outlineDate:
                    "border  border-input bg-background shadow-1 hover:bg-accent hover:text-accent-foreground",
                white: "bg-white text-primary-700",
                outlineWhite: "border-2 border-white bg-primary-700 text-white",
                ghost: "bg-grey-50 hover:bg-grey-100 text-grey-900"
            },
            size: {
                default: "h-12",
                md: "h-10",
                sm: "h-8",
                icon: "size-10",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
);

function Button({
    className,
    variant,
    size,
    asChild = false,
    ...props
}: React.ComponentProps<"button"> &
    VariantProps<typeof buttonVariants> & {
        asChild?: boolean;
    }) {
    const Comp = asChild ? Slot : "button";

    return (
        <Comp
            data-slot="button"
            className={cn(buttonVariants({ variant, size, className }))}
            {...props}
        />
    );
}

export { Button, buttonVariants };
