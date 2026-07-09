import "./globals.css";

export const metadata = {
  title: "The Lifting Ape",
  description: "Personal training — coached by Nick",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
