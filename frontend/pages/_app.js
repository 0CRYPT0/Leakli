import { JetBrains_Mono } from "next/font/google";
import "@/styles/globals.css";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export default function App({ Component, pageProps }) {
  return (
    <>
      <style>{`
        :root { --font-mono: ${jetbrainsMono.style.fontFamily}; }
        *, *::before, *::after { cursor: url('/cursor-32.png') 15 1, auto !important; }
      `}</style>
      <Component {...pageProps} />
    </>
  );
}
