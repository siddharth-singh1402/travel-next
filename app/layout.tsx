import "./globals.css";
import Providers from "./providers"; 
import { WishlistProvider } from "../context/WishlistContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <WishlistProvider>
        <Providers>
          {children} 
        </Providers>
        </WishlistProvider>
      </body>
    </html>
  );
}