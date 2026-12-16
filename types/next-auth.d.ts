import type { DefaultSession } from "next-auth";
import type { UserInfo } from "./auth";
import "next-auth/jwt";

type ProfileFields = Pick<UserInfo, "username" | "nickname" | "avatar">;

interface AuthFields {
    accessToken?: string;
    accessTokenExpiresAt?: number;
    authError?: "AccessTokenMissing" | "AccessTokenInvalid";
}

declare module "next-auth" {
    interface Session extends AuthFields {
        user: DefaultSession["user"] & ProfileFields;
    }
}

declare module "next-auth/jwt" {
    interface JWT extends AuthFields, ProfileFields {
        id?: string;
        lastValidation?: number;
    }
}
