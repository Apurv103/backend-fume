import legendLoungeImg from "@/assets/legend-lounge.jpg";

export const LegendSection = () => (
  <section className="legend" id="fume">
    <div className="wrap">
      <p className="eyebrow">The Legend of Fume</p>
      <h2 style={{ marginTop: 20 }}>
        Where the earth and the <em>otherworld</em> meet.
      </h2>
      <div className="legend-grid">
        <div>
          <p>
            Fume Lounge embodies the mystique and grandeur of the “other world” — an amalgam of
            elevated culinary fusion, eccentric mixology, and an atmosphere built to transport you
            beyond the ordinary.
          </p>
          <blockquote>
            “Whenever the earth and the otherworld meet, there is always an explosion.”
          </blockquote>
          <p>
            That collision is the house ritual: smoke over gold, violet over velvet, a kitchen that
            runs as late as the bar. Come for a pour, stay for the alchemy.
          </p>
          <div className="hours-strip">
            <div>
              <b>6PM – 10PM</b>
              <span>Bar hours</span>
            </div>
            <div>
              <b>10PM – Late</b>
              <span>After hours · Friday to Sunday</span>
            </div>
            <div>
              <b>ID at entry</b>
              <span>Physical government-issued ID</span>
            </div>
          </div>
        </div>
        <figure className="legend-img">
          <img
            src={legendLoungeImg}
            alt="Fume lounge interior — purple velvet booths, gold arches and marble tables in ambient haze"
            loading="lazy"
          />
        </figure>
      </div>
      <div className="pillars">
        <div className="pillar">
          <p className="num">i.</p>
          <h3>Premium Mixology</h3>
          <p>
            Signature pours trailing smoke, classics built properly, and a bottle list that runs
            from Absolut to Armand de Brignac Ace of Spades.
          </p>
        </div>
        <div className="pillar">
          <p className="num">ii.</p>
          <h3>Artisanal Cuisine</h3>
          <p>Calamari - Lemon Garlic, tacos, Penne Arrabiata and wings from a late kitchen.</p>
        </div>
        <div className="pillar">
          <p className="num">iii.</p>
          <h3>Unparalleled Ambiance</h3>
          <p>
            Ambient lighting, bespoke audio and opulent VIP booths — slow smoke curling through gold
            and violet.
          </p>
        </div>
      </div>
    </div>
  </section>
);
