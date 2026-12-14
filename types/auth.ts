/** 后端可公开给前端的用户资料。 */
export interface UserInfo {
    id: string | number;
    username?: string;
    nickname?: string;
    email?: string;
    mobile?: string;
    avatar?: string;
    gender?: number;
    birthday?: string;
    money?: string | number;
    score?: number;
    motto?: string;
    joinedAt?: string | null;
    lastLoginAt?: string | null;
    lastLoginIp?: string;
    createdAt?: string | null;
    updatedAt?: string | null;
}

export interface LoginRequest {
    username: string;
    password: string;
}

export interface LoginData extends UserInfo {
    token: string;
    expire: number;
    tokenExpireAt: number;
}

export interface ExtendedUser extends UserInfo {
    lastValidation?: number;
}

export type CustomUser = ExtendedUser;

export interface ValidationResult {
    valid: boolean;
    userInfo: ExtendedUser | null;
    error: string | null;
}
