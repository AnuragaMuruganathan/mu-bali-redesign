import { Arrow } from "@/components/Arrow";
import { GalleryRail } from "@/components/GalleryRail";
import { Header } from "@/components/Header";
import { HeroCrossfade } from "@/components/HeroCrossfade";
import { MotionLayer } from "@/components/MotionLayer";
import { ResponsiveImage } from "@/components/ResponsiveImage";
import { StayExplorer } from "@/components/StayExplorer";
import { bookingUrl, faqs } from "@/lib/data";

export default function Home() {
  return (
    <>
      <Header />
      <MotionLayer />
      <main id="content">
        <HeroCrossfade />

        <section id="resort" className="intro frame" data-reveal>
          <div className="intro-copy" data-reveal-item>
            <h2>High life, deep blue,<br />pure Bingin</h2>
            <p>Perched on a secluded cliff above Bingin Beach, MU pairs endless ocean views with an intimate resort atmosphere.</p>
            <p>Stay, dine and unwind. Everything is here.</p>
            <a className="text-link" href="#stay">Find your room <Arrow /></a>
          </div>
          <div className="intro-image intro-image-a" data-reveal-item>
            <ResponsiveImage name="intro-pool" alt="MU’s ocean-view pool from above" sizes="(max-width: 800px) 50vw, 22vw" width={829} height={1000} />
          </div>
          <div className="intro-image intro-image-b" data-reveal-item>
            <ResponsiveImage name="intro-lumba" alt="Tropical gardens around the MU pool" sizes="(max-width: 800px) 50vw, 22vw" />
          </div>
          <div className="intro-image intro-image-c" data-reveal-item>
            <ResponsiveImage name="intro-villa" alt="Golden sunset over the Bingin coastline" sizes="(max-width: 800px) 50vw, 22vw" width={800} height={1000} />
          </div>
          <div className="intro-image intro-image-d" data-reveal-item>
            <ResponsiveImage name="intro-bali" alt="Balinese penjor above the ocean" sizes="(max-width: 800px) 50vw, 22vw" width={778} height={1000} />
          </div>
        </section>

        <StayExplorer />

        <section id="dining" className="dining frame" data-reveal>
          <div className="dining-main" data-reveal-item>
            <ResponsiveImage name="dining-1" alt="Sunset dinner at Abracadabra by MU" sizes="(max-width: 800px) 100vw, 55vw" width={800} height={1000} />
          </div>
          <div className="dining-copy" data-reveal-item>
            <div>
              <h2>Abracadabra by Mû</h2>
              <p>Cliffside dining, fresh seafood and cocktails at golden hour. Resort guests and day visitors are welcome.</p>
              <p>Advance reservations are recommended.</p>
              <a className="button button-blue" href="mailto:mubungalow@gmail.com?subject=Table%20reservation%20at%20Abracadabra">
                Reserve a table <Arrow />
              </a>
            </div>
            <div className="dining-pair">
              <ResponsiveImage name="dining-3" alt="Warm sunset across the Abracadabra dining terrace" sizes="25vw" width={1000} height={1000} />
              <ResponsiveImage name="dining-4" alt="Fresh preparation at Abracadabra restaurant" sizes="25vw" width={800} height={1000} />
            </div>
          </div>
        </section>

        <section id="wellness" className="wellness frame" data-reveal>
          <div className="wellness-panel" data-reveal-item>
            <div className="wellness-image">
              <ResponsiveImage name="spa-tall" alt="Natural spa treatment with Balinese flowers" sizes="(max-width: 800px) 50vw, 30vw" width={800} height={1000} />
            </div>
            <div className="wellness-caption">
              <h3>Spa at Mû</h3>
              <p>Natural treatments and calming rituals.</p>
            </div>
          </div>
          <div className="wellness-copy" data-reveal-item>
            <h2>Restore body,<br />mind &amp; soul</h2>
            <p>Ocean breezes, thoughtful spa rituals and energising yoga create space to slow down.</p>
            <p>Open to staying guests and day visitors.</p>
            <a className="button button-light" href="mailto:mubungalow@gmail.com?subject=Spa%20and%20yoga%20at%20MU">
              Plan your visit <Arrow />
            </a>
          </div>
          <div className="wellness-panel" data-reveal-item>
            <div className="wellness-image">
              <ResponsiveImage name="yoga-wide" alt="Yoga above the ocean at sunset in Bingin" sizes="(max-width: 800px) 50vw, 30vw" />
            </div>
            <div className="wellness-caption">
              <h3>Yoga at Mû</h3>
              <p>Practice in the peaceful ocean-side shala.</p>
            </div>
          </div>
        </section>

        <GalleryRail />

        <section id="faq" className="faq frame" data-reveal>
          <div className="faq-list" data-reveal-item>
            <h2>Good to know</h2>
            {faqs.map((faq, index) => (
              <details key={faq.question} name="mu-faq" open={index === 0}>
                <summary>{faq.question}<span aria-hidden="true">+</span></summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
          <div className="faq-visual" data-reveal-item>
            <div className="faq-image">
              <ResponsiveImage name="spa-wide" alt="A peaceful spa room overlooking the ocean" sizes="(max-width: 800px) 100vw, 38vw" />
            </div>
            <div className="arrival-facts">
              <p><strong>Check-in</strong>From 2:00 p.m.</p>
              <p><strong>Check-out</strong>By 12:00 noon</p>
              <p><strong>Airport pickup</strong>On request</p>
            </div>
          </div>
        </section>

        <section id="contact" className="contact frame" data-reveal>
          <div className="contact-copy" data-reveal-item>
            <h2>Meet you above<br />the waves</h2>
            <address>Jl. Pantai Bingin, Pecatu 80364<br />Bali, Indonesia</address>
            <div className="contact-links">
              <a href="mailto:mubungalow@gmail.com">mubungalow@gmail.com</a>
              <a href="https://wa.me/6285338167746" target="_blank" rel="noreferrer">+62 85 338 167 746</a>
              <a href="https://maps.app.goo.gl/jrxenXu7txLuutsE6" target="_blank" rel="noreferrer">Open in Google Maps <Arrow /></a>
            </div>
            <a className="button button-blue" href={bookingUrl} target="_blank" rel="noreferrer">Book your stay <Arrow /></a>
          </div>
          <div className="contact-image" data-reveal-item>
            <ResponsiveImage name="gallery-3" alt="Thatched cliff pavilion at MU Bali" sizes="(max-width: 800px) 100vw, 48vw" width={800} height={1000} />
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="footer-brand" href="#home" aria-label="Back to MU Bali home"><img src="/logo.svg" alt="MU Bali" width="599" height="207" /></a>
        <nav aria-label="Footer navigation">
          <a href="#stay">Stay</a>
          <a href="#dining">Dining</a>
          <a href="#wellness">Wellness</a>
          <a href="#gallery">Gallery</a>
          <a href="#faq">FAQ</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="footer-meta">
          <a href="https://www.instagram.com/mu_bali" target="_blank" rel="noreferrer">@mu_bali</a>
          <p>2026 © Mû Boutique Resort &amp; Spa</p>
        </div>
      </footer>
    </>
  );
}
