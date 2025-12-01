export default function Home() {
  return (
    <main className="home">
      <section className="hero">
        <div>
          <div className="tag">🔥 LIMITED EVENT</div>
          <h1>Equip Your Account With the Best Loot</h1>
          <p>Only this week — get exclusive skins from your favorite games.</p>
          <span className="price">from <b>$4.99</b></span>
          <button className="btn-shop">Shop Now →</button>
        </div>

        <img
          src="/hero_items.png"
          alt="Gaming items"
          className="hero-img"
        />
      </section>

      {/* Secondary Banner */}
      <section className="promo">
        <img src="/starbucks_gaming_card.png" alt="Promo" />
        <div>
          <h2>Trade, Buy & Sell</h2>
          <p>Earn profits by selling unused skins instantly.</p>
        </div>
      </section>
    </main>
  );
}
