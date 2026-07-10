import { Outlet } from "@remix-run/react";
import { TmHalfImage } from "~/lib/atomic/templates";

export default function AuthLayout() {
    return (
        <TmHalfImage>
            <Outlet />
        </TmHalfImage>
    );
} 