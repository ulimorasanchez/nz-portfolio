import "./globals.css";
import Nav from "@/components/Nav";
import { style as s } from "@/lib/content";

export const metadata = { title: s.siteName };

export default function Layout({ children }: { children: React.ReactNode }) {
  const fonts = [...new Set([s.headingFont, s.bodyFont])]
    .map((f) => `family=${f.replace(/ /g, "+")}:ital,wght@0,400;0,700;1,400`).join("&");
  const vars = {
    "--text": s.textColor, "--name": s.nameColor, "--link": s.linkColor, "--page": s.pageColor,
    "--head": `"${s.headingFont}"`, "--body": `"${s.bodyFont}"`, "--size": `${s.textSize}px`,
    "--style": s.italic ? "italic" : "normal", "--align": s.align,
  } as React.CSSProperties;
  return (
    <html lang="en" style={vars}>
      <head><link rel="stylesheet" href={`https://fonts.googleapis.com/css2?${fonts}&display=swap`} /></head>
      <body><Nav name={s.siteName} />{children}</body>
    </html>
  );
}
