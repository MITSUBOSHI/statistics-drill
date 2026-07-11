import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "統計のアトリエ | 見て、動かして、腑に落ちる統計学",
  description: "統計検定2級〜準1級のコアコンセプトを、直感・数式・シミュレーションで学ぶ無料教材。",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
