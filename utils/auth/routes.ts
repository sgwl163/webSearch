// signIn 的 code 是后端返回的拒绝原因；"credentials" 是 Auth.js 的默认值，没有具体原因。
export function signInErrorMessage(code?: string): string {
    return code && code !== "credentials" ? code : "账号或密码错误，或账号已被禁用";
}

export function isProtectedAuthPath(pathname: string): boolean {
    return pathname === "/user" || pathname.startsWith("/user/");
}
