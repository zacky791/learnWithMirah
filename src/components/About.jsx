import { Check } from 'lucide-react';
import { about } from '../data/content';
import { SmileyDoodle, KidsIllustration } from '../assets/illustrations/Doodles';

export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <div className="about-card">
          <div className="about-photo">
            <img src={about.image} alt={about.imageAlt} />
          </div>

          <div className="about-middle">
            <span className="section-label">{about.label}</span>
            <h2 className="about-heading">{about.heading}</h2>
            <p className="about-bio">{about.bio}</p>
            <ul className="about-checks">
              {about.highlights.map((item) => (
                <li key={item} className="about-check">
                  <span className="check-icon" aria-hidden="true">
                    <Check size={14} strokeWidth={3} />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="about-right">
            <blockquote className="about-quote">
              <SmileyDoodle className="smiley" />
              “{about.quote}”
            </blockquote>
            <KidsIllustration className="about-kids" />
          </div>
        </div>
      </div>
    </section>
  );
}
