import "../styles/globals.css";

export const metadata = {
  title: "Axion Intelligence ? Workflow Intelligence for Enterprise AI",
  description:
    "Turn unstructured, proprietary enterprise data into workflow intelligence for next?generation multimodal AI agents.",
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
