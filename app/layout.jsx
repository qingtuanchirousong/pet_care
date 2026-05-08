import "./globals.css";

export const metadata = {
  title: "泡泡爪印宠物洗护店",
  description: "泡泡爪印宠物洗护店单页预约网站",
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>{children}</body>
    </html>
  );
}
