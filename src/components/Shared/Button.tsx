import type {ComponentProps} from "react";

type Variant = "primary" | "secondary" | "success" | "warning" | "danger";
type Button = ComponentProps<"button"> & {
    variant: Variant;
}

function Button({children, variant = "primary",className ,...rest }: Button) {
    return (
        <button className={`px-4 py-2 rounded-md font-medium cursor-pointer ${getVariantClasses(variant)} ${className}`} {...rest}>{children}</button>
    )
}

export default Button

function getVariantClasses(variant: Variant) {
    switch (variant) {
        case "primary":
            return "bg-purple-950 text-white hover:bg-purple-900";
        case "secondary":
            return "bg-gray-200 text-gray-800 hover:bg-gray-300";
        case "success":
            return "bg-green-600 text-white hover:bg-green-700";
        case "warning":
            return "bg-yellow-500 text-black hover:bg-yellow-600";
        case "danger":
            return "bg-red-600 text-white hover:bg-red-700";
        default:
            return "";
    }
}