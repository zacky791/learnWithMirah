import { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { testimonials } from '../data/content';

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const items = testimonials.items;
  const current = items[index];

  const prev = () => setIndex((i) => (i === 0 ? items.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === items.length - 1 ? 0 : i + 1));

  return (
    <section className="testimonials" id="testimonials">
      <span className="section-label">{testimonials.label}</span>
      <h2 className="testimonials-heading">{testimonials.heading}</h2>

      <div className="testimonials-card">
        <div className="testimonial-slide" key={current.id}>
          <div className="testimonial-avatar">
            <img src={current.avatar} alt={current.name} />
          </div>
          <p className="testimonial-quote">“{current.quote}”</p>
          <p className="testimonial-name">
            {current.name}, {current.location}
          </p>
          <div className="testimonial-stars" aria-label={`${current.rating} out of 5 stars`}>
            {Array.from({ length: current.rating }).map((_, i) => (
              <Star key={i} size={16} fill="#FFC94D" stroke="#FFC94D" />
            ))}
          </div>
          <p className="sample-note">Sample content — replace with real parent reviews</p>
        </div>

        <div className="testimonial-nav">
          <button
            type="button"
            className="testimonial-arrow"
            onClick={prev}
            aria-label="Previous testimonial"
          >
            <ChevronLeft size={18} />
          </button>
          <div className="testimonial-dots">
            {items.map((item, i) => (
              <button
                key={item.id}
                type="button"
                className={`testimonial-dot ${i === index ? 'active' : ''}`}
                aria-label={`Go to testimonial ${i + 1}`}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>
          <button
            type="button"
            className="testimonial-arrow"
            onClick={next}
            aria-label="Next testimonial"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
