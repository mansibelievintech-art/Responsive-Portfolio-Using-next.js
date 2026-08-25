import "./globals.css";

export const metadata = {
  title: "Mansi Mishra — Software Developer",
  description: "Portfolio of Mansi Mishra, a software developer focused on thoughtful, reliable web experiences."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
