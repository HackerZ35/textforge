import "./globals.css";

export const metadata = {
  title: "TextForge - Transform Your Text for Any Platform",
  description: "Transform messy text into clean, formatted content for Twitter, TikTok, LinkedIn, and more. Free text formatting tool with smart transformations.",
  keywords: "text formatter, social media formatter, twitter thread, tiktok caption, linkedin post, text transformation",
  authors: [{ name: "TextForge" }],
  openGraph: {
    title: "TextForge - Transform Your Text for Any Platform",
    description: "Transform messy text into clean, formatted content for social media platforms",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
