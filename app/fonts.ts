import localFont from "next/font/local";

export const roobert = localFont({
  src: [
    { path: "./fonts/Roobert-TRIAL-Light.woff2",    weight: "300", style: "normal" },
    { path: "./fonts/Roobert-TRIAL-Regular.woff2",  weight: "400", style: "normal" },
    { path: "./fonts/Roobert-TRIAL-Medium.woff2",   weight: "500", style: "normal" },
    { path: "./fonts/Roobert-TRIAL-SemiBold.woff2", weight: "600", style: "normal" },
    { path: "./fonts/Roobert-TRIAL-Bold.woff2",     weight: "700", style: "normal" },
    { path: "./fonts/Roobert-TRIAL-Heavy.woff2",    weight: "800", style: "normal" },
  ],
  variable: "--font-roobert",
  display: "swap",
});