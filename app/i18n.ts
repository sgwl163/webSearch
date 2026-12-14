import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// 自动加载 resources 资源
const resources: Record<string, { translation: Record<string, unknown> }> = {};

try {
  // 利用 Webpack 的 require.context 自动读取 ../lang 目录下所有的 .ts 文件
  // 这样新增语言包时无需再手动 import
  const req = (require as any).context('../lang', false, /\.ts$/);
  req.keys().forEach((key: string) => {
    const lang = key.replace('./', '').replace('.ts', '');
    // 排除可能的 index.ts 
    if (lang !== 'index') {
      resources[lang] = {
        translation: req(key).default || req(key)
      };
    }
  });
} catch (error) {
  console.warn("当前打包环境不支持 require.context 自动加载语言包", error);
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "zh-CN",
    // 语言探测与持久化：切换语言时由 i18next 自己写入 cookie，
    // 服务端 app/layout.tsx 读取同名 cookie 完成 SSR 语言对齐。
    detection: {
      order: ["cookie", "navigator"],
      caches: ["cookie"],
    },
    interpolation: {
      escapeValue: false 
    }
  });

export default i18n;
