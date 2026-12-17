interface DoorPolicySectionProps {
  onScrollToSection: (id: string) => void;
}

export const DoorPolicySection = ({ onScrollToSection }: DoorPolicySectionProps) => (
  <section className="block door" id="door-policy">
    <div className="wrap">
      <p className="eyebrow">Door Policy</p>
      <h2 style={{ marginTop: 18, maxWidth: "16ch" }}>
        Know before <em>you arrive</em>
      </h2>
      <div className="door-grid">
        <div className="door-card wide">
          <p className="eyebrow">Hours</p>
          <h3>Bar &amp; after hours</h3>
          <div className="hours-duo">
            <div>
              <p className="door-sub">Bar Hours</p>
              <p className="big">6PM to 10PM</p>
            </div>
            <div>
              <p className="door-sub">After Hours Policy</p>
              <p className="big">10PM – Late</p>
              <p style={{ marginTop: 6 }}>Friday to Sunday</p>
            </div>
          </div>
        </div>
        <div className="door-card">
          <p className="eyebrow">Dress Code</p>
          <h3>Dress for the room</h3>
          <p className="door-sub">Bar Hours</p>
          <ul>
            <li>No hats</li>
            <li>Avoid sportswear and tracksuits</li>
          </ul>
          <p className="door-sub">After Hours · Ladies / Gents</p>
          <ul>
            <li>No trainers or sliders</li>
            <li>No sweatpants or casual trousers</li>
            <li>No beachwear or fleeces</li>
            <li>No hats</li>
          </ul>
        </div>
        <div className="door-card">
          <p className="eyebrow">ID &amp; Entry</p>
          <h3>Physical ID at entry</h3>
          <p>
            Underage patrons are not permitted. All guests must present a physical
            government-issued ID at entry.
          </p>
        </div>
        <div className="door-card">
          <p className="eyebrow">Guest List</p>
          <h3>Arrive early, together</h3>
          <p>
            Arrive early with your group. Guest-list requests are taken by date — pick your night in
            the form above and our team confirms shortly.
          </p>
        </div>
        <div className="door-card">
          <p className="eyebrow">Conduct</p>
          <h3>Zero-tolerance violence policy</h3>
          <p>
            Physical violence carries a $5,000 fine and a 6-year ban through the Canadian venue
            ID-scan database.
          </p>
        </div>
      </div>

      <div className="closing">
        <p className="eyebrow" style={{ textAlign: "center" }}>
          #FeelTheFume
        </p>
        <h2>
          Ready to witness what awaits in the <em>otherworld?</em>
        </h2>
        <p className="lede" style={{ margin: "0 auto" }}>
          Request your spot on the guest list for priority VIP access.
        </p>
        <div className="btn-row">
          <a
            className="btn btn-gold"
            href="#guest-list"
            onClick={(e) => {
              e.preventDefault();
              onScrollToSection("guest-list");
            }}
          >
            Join Guest List
          </a>
          <a className="btn btn-ghost" href="tel:+14372653863">
            Call (437) 265-3863
          </a>
        </div>
      </div>
    </div>
  </section>
);
