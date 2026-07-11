import type { Metadata } from "next";
import "./globals.css";
import "./enhancements.css";

export const metadata: Metadata = {
  title: "統計のアトリエ | 見て、動かして、腑に落ちる統計学",
  description: "統計検定2級の基礎から準1級への橋渡しまで、30レッスンと確認問題で学ぶ無料の統計教材。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
