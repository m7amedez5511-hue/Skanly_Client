"use client";

import { useContext } from "react";
import { AuthContext } from "@/app/context/AuthContext";
import Loading from "@/app/loading";

export default function AuthGuard({ children }: { children: React.ReactNode }) {
    const { isLoading } = useContext(AuthContext);

    if (isLoading) {
        return <Loading />;
    }

    return <>{children}</>;
}
