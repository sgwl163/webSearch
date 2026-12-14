"use client";

import { ReactNode } from "react";
import i18n from "@/app/i18n";

export function I18nProvider({ children, lng }: { children: ReactNode; lng: string }) {
  // 在服务端和客户端渲染前同步设置语言，避免传递 props
  if (i18n.language !== lng) {
    i18n.changeLanguage(lng);
  }

  return <>{children}</>;
}