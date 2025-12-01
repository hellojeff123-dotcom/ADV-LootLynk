import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "LootLynk – Gaming Items Marketplace",
  description: "Buy, sell, and trade in-game items across multiple titles.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        {/* Navbar */}
        <header className="header">
          <div className="logo">
            <img src="/logo_lootlynk.svg" alt="LootLynk" />
            <div>
              <h2>LootLynk</h2>
              <span>Gaming Item Marketplace</span>
            </div>
          </div>

          <select className="location">
            <option>Select Game</option>
            <option>Dota 2</option>
            <option>CS2</option>
            <option>Valorant</option>
            <option>Fortnite</option>
          </select>

          <input
            className="search"
            type="text"
            placeholder="Search skins, items, bundles..."
          />

          <div className="header-right">
            <button className="login">Login</button>
            <span className="cart">$0.00</span>
            <span className="cart-icon">🛒</span>
          </div>
        </header>

        {/* Navigation */}
        <nav className="navbar">
          <button className="categories-btn">☰ ALL GAME CATEGORIES ▾</button>
          <a href="/">HOME</a>
          <a href="/">MARKETPLACE ▾</a>
          <a href="/">BUNDLE DEALS</a>
          <a href="/">TOP SELLERS</a>
          <a href="/">NEWS</a>
          <a href="/">CONTACT</a>
        </nav>

        {children}
      </body>
    </html>
  );
}
