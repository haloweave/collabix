import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { bookableProduct, findTermPlan, money, productPriceMinor, termMonthlyMinor, type TermPlanKey } from "@/lib/tariff";
// Starting prices for the space cards, straight from the tariff.
// The cheapest of the given plans still on sale, else the cheapest listed
// (the homepage never shows a Sold out badge).
const fromMonth = (...keys: TermPlanKey[]) => {
  const plans = keys.map((k) => findTermPlan(k)!);
  const onSale = plans.filter((p) => p.onSale);
  const prices = (onSale.length ? onSale : plans).map((p) => termMonthlyMinor(p));
  return `From ${money(Math.min(...prices) / 100)} / month`;
};
// Real photos of the floor for the "Take a look inside" mosaic. `wide`
// tiles span both columns on phones; `pos` aims the crop at the subject.
const gallery = [
  { key: "lounge", label: "Lounge", alt: "Blue sofa and armchair in the breakout lounge", pos: "50% 65%" },
  { key: "cafe", label: "Café", alt: "Café counter with orange stools against a leaf-print wall", pos: "50% 60%", wide: true },
  { key: "boardroom-door", label: "The Boardroom", alt: "Frosted glass door to the boardroom", pos: "50% 50%" },
  { key: "boardroom", label: "Boardroom", alt: "Marble boardroom table facing a wall-mounted display", pos: "50% 62%" },
  { key: "desks-storage", label: "Dedicated desks", alt: "Desks with mesh chairs and pedestal storage", pos: "50% 70%" },
  { key: "cafe-tall", label: "Pantry", alt: "High café tables under pendant lights", pos: "50% 60%" },
  { key: "desks-plants", label: "Open desks", alt: "Shared desks seen past a planter of green leaves", pos: "50% 78%", wide: true },
  { key: "desks-row", label: "Hot desks", alt: "A long row of shared desks under track lighting", pos: "50% 65%" },
];
const fromHour =`From ${money(productPriceMinor(bookableProduct("meeting-4")!) / 100)} / hour`;
export const metadata: Metadata = {title: "Collabix \u00b7 Work Lounge \u00b7 Bengaluru"};
export default function Page() { return <div className="home">


  
  

  
  <section className="hero">
    <div className="hero-bg"></div>
    <div className="hero-scrim"></div>
    <div className="wrap">
      <div className="hero-inner">
        <span className="eyebrow reveal">Work Lounge · Bengaluru</span>
        <h1 className="display reveal d1">Where serious<br />work <em>happens.</em></h1>
        <p className="lead hero-sub reveal d2">A premium managed work lounge built for growth-stage founders, enterprise teams and senior professionals. Restrained. Purposeful. Ready when you are.</p>
        <div className="hero-cta reveal d3">
          <a className="btn btn-gold" href="/book">Book a Space <span className="arw">→</span></a>
        </div>
        <div className="hero-meta reveal d4">
          <div className="item"><div className="k">28</div><div className="l">Shared desks</div></div>
          <div className="item"><div className="k">04</div><div className="l">Private cabins</div></div>
          <div className="item"><div className="k">02</div><div className="l">Cabins &amp; boardroom</div></div>
          <div className="item"><div className="k">24·7</div><div className="l">Open · Every day</div></div>
        </div>
      </div>
    </div>
  </section>

  
  <section className="pad section-ivory" id="spaces">
    <div className="wrap">
      <div className="sec-head reveal">
        <span className="eyebrow">01 · Choose your space</span>
        <h2 className="section-title"><span className="thin">Room for every</span> way of working.</h2>
        <p className="lead">From a flexible seat for the afternoon to a private cabin for your team — each space is finished to the same standard: warm ivory surfaces, satin-brass details, and light tuned to 2700K.</p>
      </div>
      <div className="spaces">

        <Link className="space-card reveal" href="/spaces/hot-desk">
          <div className="img"><Image width={1200} height={800} sizes="(max-width: 820px) 100vw, 50vw" src="/collabix/img/photos/openoffice.jpg" alt="Open-plan hot desk area" /></div>
          <div className="body">
            <span className="kicker">Flexible</span>
            <h3>Hot Desk</h3>
            <p>A seat in the open lounge — sit anywhere that&#39;s free, plug in and go.</p>
            <div className="price"><span className="per">{fromMonth("hot-desk")}</span>
              <span className="book">Learn more <span className="arw">→</span></span></div>
          </div>
        </Link>

        <Link className="space-card reveal d1" href="/spaces/dedicated-desk">
          <div className="img"><Image width={1200} height={800} sizes="(max-width: 820px) 100vw, 50vw" src="/collabix/img/photos/desk.jpg" alt="Dedicated desk with storage" /></div>
          <div className="body">
            <span className="kicker">Reserved</span>
            <h3>Dedicated Desk</h3>
            <p>Your own fixed seat with a locker and meeting-room credits — same spot, every day.</p>
            <div className="price"><span className="per">{fromMonth("dedicated-desk")}</span>
              <span className="book">Learn more <span className="arw">→</span></span></div>
          </div>
        </Link>

        <Link className="space-card reveal" href="/spaces/private-cabin">
          <div className="img"><Image width={1200} height={800} sizes="(max-width: 820px) 100vw, 50vw" src="/collabix/img/photos/cabin.jpg" alt="Private cabin for teams" /></div>
          <div className="body">
            <span className="kicker">Private · 4 people</span>
            <h3>Private Cabin</h3>
            <p>An enclosed cabin for a team of four, with standard fit-out — ready to move in.</p>
            <div className="price"><span className="per">{fromMonth("cabin-base", "cabin-pro", "cabin-enterprise")}</span>
              <span className="book">Learn more <span className="arw">→</span></span></div>
          </div>
        </Link>

        <Link className="space-card reveal d1" href="/spaces/meeting-rooms">
          <div className="img"><Image width={1200} height={800} sizes="(max-width: 820px) 100vw, 50vw" src="/collabix/img/photos/meeting.jpg" alt="The boardroom" /></div>
          <div className="body">
            <span className="kicker">Cabins &amp; boardroom</span>
            <h3>By the Hour</h3>
            <p>A private 4-seat cabin with TV and whiteboard, or the 8-seat boardroom with integrated VC.</p>
            <div className="price"><span className="per">{fromHour}</span>
              <span className="book">Learn more <span className="arw">→</span></span></div>
          </div>
        </Link>

      </div>
    </div>
  </section>

  
  <section className="pad section-navy grid-texture">
    <div className="grid-texture"></div>
    <div className="wrap">
      <div className="sec-head reveal">
        <span className="eyebrow">02 · What Collabix stands for</span>
        <h2 className="section-title">Three ideas, held together.</h2>
        <p className="lead">The name compounds <em>Collaborate</em> and <em>Matrix</em> — a network of ambitious professionals moving forward together.</p>
      </div>
      <div className="pillars reveal d1">
        <div className="pillar">
          <span className="sym">△</span>
          <span className="tag">Stability</span>
          <h3>A fixed foundation</h3>
          <p>Midnight navy is the anchor — heavy, grounded, trustworthy. The kind of place where serious work happens, every day.</p>
        </div>
        <div className="pillar">
          <span className="sym">→</span>
          <span className="tag">Progress</span>
          <h3>Always moving forward</h3>
          <p>The forward arrow is our motion signature — a directional device in every detail, for professionals who don&#39;t stand still.</p>
        </div>
        <div className="pillar">
          <span className="sym">✦</span>
          <span className="tag">Community</span>
          <h3>Warmth that holds</h3>
          <p>Gold is the warmth that binds it together — used sparingly, in the handles, the light, the lettering. Restraint as luxury.</p>
        </div>
      </div>
    </div>
  </section>

  <section className="pad section-ivory" id="inside">
    <div className="wrap">
      <div className="sec-head reveal">
        <span className="eyebrow">03 · Inside Collabix</span>
        <h2 className="section-title"><span className="thin">Take a look</span> inside.</h2>
        <p className="lead">The real floor at HRBR Layout — the desks, the boardroom, the lounge and the café.</p>
      </div>
      <div className="gallery reveal d1">
        {gallery.map((g) => (
          <figure key={g.key} className={`tile g-${g.key}${g.wide ? " wide" : ""}`}>
            <Image fill sizes={g.wide ? "(max-width: 820px) 100vw, 50vw" : "(max-width: 820px) 50vw, 25vw"} src={`/collabix/img/photos/gallery/${g.key}.jpg`} alt={g.alt} style={{ objectPosition: g.pos }} />
            <figcaption>{g.label}</figcaption>
          </figure>
        ))}
      </div>
      <div className="reveal d2" style={{"marginTop": "2rem"}}>
        <a className="link-arw" href="/book">Book a tour <span className="arw">→</span></a>
      </div>
    </div>
  </section>

  
  <section className="pad section-ivory">
    <div className="wrap">
      <div className="sec-head reveal">
        <span className="eyebrow">04 · Everything included</span>
        <h2 className="section-title"><span className="thin">Membership that</span> takes care of the rest.</h2>
      </div>
      <div className="amenity-strip reveal d1">
        <div className="cell">
          <div className="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 12.5a10 10 0 0114 0M8 15.5a6 6 0 018 0"></path><circle cx="12" cy="19" r="1.2" fill="currentColor" stroke="none"></circle></svg></div>
          <h4>1 Gbps Wi-Fi</h4><p>Enterprise fibre with wired backup.</p>
        </div>
        <div className="cell">
          <div className="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M18 8h1a3 3 0 010 6h-1M4 8h14v5a5 5 0 01-5 5H9a5 5 0 01-5-5zM7 3v2M11 3v2M15 3v2"></path></svg></div>
          <h4>Café &amp; Pantry</h4><p>Barista coffee and a stocked pantry.</p>
        </div>
        <div className="cell">
          <div className="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><rect x="3" y="4" width="18" height="14" rx="1.5"></rect><path d="M3 9h18M8 22h8"></path></svg></div>
          <h4>Cabins &amp; Boardroom</h4><p>Private cabins and a boardroom with VC, by the hour.</p>
        </div>
        <Link className="cell" href="/services/gst-accounting">
          <div className="ic"><svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M7 3h7l5 5v13H7zM14 3v5h5M10 13h6M10 17h6"></path></svg></div>
          <h4>GST &amp; CA Support</h4><p>GST registration and filing, accounts and CA help.</p>
        </Link>
      </div>
      <div className="reveal d2" style={{"marginTop": "2rem"}}>
        <a className="link-arw" href="/amenities">See all amenities <span className="arw">→</span></a>
      </div>
    </div>
  </section>

  
  <section className="pad-sm cta-band grid-texture">
    <div className="grid-texture"></div>
    <div className="wrap">
      <div className="inner reveal">
        <h2>Reserve your space at <span className="gold-line">Collabix</span> — it takes about a minute.</h2>
        <a className="btn btn-gold" href="/book">Book a Space <span className="arw">→</span></a>
      </div>
    </div>
  </section>

  
  <section className="pad section-ivory" id="location">
    <div className="wrap">
      <div className="loc">
        <div className="reveal">
          <span className="eyebrow">05 · Find us</span>
          <h2 className="section-title" style={{"margin": "1rem 0 1.6rem"}}>Bengaluru.</h2>
          <div className="addr-row"><span className="lab">Address</span><span className="val">Collabix Work Lounge, 261, Ashwini Arcade, 3rd Floor, 100 Feet Road, HRBR Layout,<br />Bengaluru, Karnataka 560043</span></div>
          <div className="addr-row"><span className="lab">Hours</span><span className="val">Open 24/7, every day</span></div>
          <div className="addr-row"><span className="lab">Enquiries</span><span className="val"><a href="tel:+919632771444">+91 96327 71444</a> &nbsp;·&nbsp; <a href="mailto:connect@collabix.co.in">connect@collabix.co.in</a></span></div>
          <div style={{"marginTop": "1.8rem", "display": "flex", "gap": "1rem", "flexWrap": "wrap"}}><a className="btn btn-navy" href="/book">Book a tour &amp; space <span className="arw">→</span></a><a className="btn btn-ghost" href="https://maps.app.goo.gl/arjxnvUYfqe5oUKX7" target="_blank" rel="noopener noreferrer">Open in Google Maps <span className="arw">→</span></a></div>
        </div>
        <div className="map reveal d1">
          <iframe title="Collabix Work Lounge on Google Maps" loading="lazy" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5005.883606920683!2d77.65261799999999!3d13.017910200000001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae17006cc90ed3%3A0xd1fad3fb1839eda9!2sCollabix%20Work%20Lounge!5e1!3m2!1sen!2sin!4v1790176052775!5m2!1sen!2sin"></iframe>
        </div>
      </div>
    </div>
  </section>

  
  

  

  
  

  

</div>; }
