import { useSession } from "next-auth/react";
import { useEffect, useRef } from "react";

import { invalidateClientSession } from "@/utils/auth/session";

export function useAuth() {
    const { data: session, status } = useSession();
    const signingOut = useRef(false);

    useEffect(() => {
        if (!session?.authError || signingOut.current) return;

        signingOut.current = true;
        void invalidateClientSession().finally(() => {
            signingOut.current = false;
        });
    }, [session?.authError]);

    return {
        session,
        isLoading: status === "loading",
        isAuthenticated: status === "authenticated" && !session?.authError,
        user: session?.user ?? null,
        token: session?.accessToken ?? null,
    };
}
