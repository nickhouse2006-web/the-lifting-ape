import "./globals.css";

export const metadata = {
  title: "The Lifting Ape — Personal Training",
  description: "Custom training and nutrition coaching.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
