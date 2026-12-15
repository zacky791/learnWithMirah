import { teachingHighlights } from '../data/content';
import {
  LightbulbIcon,
  ChartIcon,
  HeartIcon,
  TrophyIcon,
} from '../assets/illustrations/Doodles';

const icons = {
  lightbulb: LightbulbIcon,
  chart: ChartIcon,
  heart: HeartIcon,
  trophy: TrophyIcon,
};

export default function TeachingHighlights() {
  return (
    <section className="teaching" id="teaching">
      <div className="container teaching-layout">
        <div className="teaching-intro">
          <span className="section-label">{teachingHighlights.label}</span>
          <h2 className="teaching-heading">{teachingHighlights.heading}</h2>
          <p>{teachingHighlights.description}</p>
        </div>

        <div className="teaching-items">
          {teachingHighlights.items.map((item) => {
            const Icon = icons[item.icon];
            return (
              <article key={item.id} className="teaching-item">
                <Icon className="teaching-icon" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
