import "./globals.css";

export const metadata = {
  title: "英语单词记忆助手",
  description: "一个支持释义回忆、生词本、本地进度和四选一测验的英语单词记忆助手。",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
