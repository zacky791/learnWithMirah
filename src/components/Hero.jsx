import { ArrowRight, ChevronDown } from 'lucide-react';
import { hero, getWhatsAppUrl } from '../data/content';
import {
  YellowUnderline,
  CrownDoodle,
  StarDoodle,
  SquiggleLines,
} from '../assets/illustrations/Doodles';

export default function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-content">
          <p className="hero-greeting">{hero.greeting}</p>
          <h1 className="hero-title">
            <span className="hero-title-line">{hero.titleLine1}</span>
            <span className="hero-title-accent">
              {hero.titleLine2}
              <YellowUnderline className="hero-underline" />
            </span>
          </h1>
          <p className="hero-desc">{hero.description}</p>
          <div className="hero-actions">
            <a
              className="btn btn-navy"
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
            >
              Book a Lesson
              <ArrowRight size={18} strokeWidth={2.5} />
            </a>
            <a className="btn btn-outline" href="#about">
              Learn More
              <ChevronDown size={18} strokeWidth={2.5} />
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="hero-image-wrap">
            <img src={hero.image} alt={hero.imageAlt} />
          </div>
          <CrownDoodle className="hero-crown" />
          <SquiggleLines className="hero-squiggle" />
          <StarDoodle className="hero-star hero-star-1" />
          <StarDoodle className="hero-star hero-star-2" color="#5B8DEF" />
          <p className="hero-partner">{hero.partnerNote}</p>
        </div>
      </div>
    </section>
  );
}
