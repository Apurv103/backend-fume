export const OffersSection = () => (
  <section className="block offers" id="offers">
    <div className="wrap">
      <p className="eyebrow">Exclusive Offers</p>
      <h2 style={{ marginTop: 18, maxWidth: "16ch" }}>
        Secret drops, <em>first to followers</em>
      </h2>
      <p className="lede" style={{ marginTop: 18 }}>
        Secret weekly drops, guest DJ announcements and VIP lounge specials land on our socials
        before anywhere else.
      </p>
      <div className="social-grid">
        <a
          className="social-card"
          href="https://www.instagram.com/fumelounge"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="plat">Instagram</span>
          <h3>@fumelounge</h3>
          <p>Weekly drops, DJ announcements and the room at its best.</p>
          <span className="go">Follow →</span>
        </a>
        <a
          className="social-card"
          href="https://www.tiktok.com/@fume.lounge"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="plat">TikTok</span>
          <h3>@fume.lounge</h3>
          <p>Pours, smoke and late-night moments from the floor.</p>
          <span className="go">Watch →</span>
        </a>
        <a
          className="social-card"
          href="https://www.facebook.com/fumelounge/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <span className="plat">Facebook</span>
          <h3>Fume Lounge</h3>
          <p>Events, VIP specials and guest-list openings.</p>
          <span className="go">Follow →</span>
        </a>
      </div>
    </div>
  </section>
);
