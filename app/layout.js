
import "./globals.css";
import Navbar from "../components/Navbar";
import { TeamProvider } from "./providers";

export const metadata = {
  title: "Pokémon Explorer",
  description: "Explore Pokémon and build your own team"
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <TeamProvider>
          <Navbar />
          {children}
        </TeamProvider>
      </body>
    </html>
  );
}
