import { CircleCheck } from 'lucide-react';
import { subjects } from '../data/content';
import { BooksIllustration } from '../assets/illustrations/Doodles';

export default function Subjects() {
  return (
    <section className="subjects" id="subjects">
      <span className="section-label">{subjects.label}</span>
      <h2 className="subjects-heading">{subjects.heading}</h2>
      <p className="subjects-subtitle">{subjects.subtitle}</p>
      <ul className="subjects-list">
        {subjects.list.map((subject) => (
          <li key={subject}>
            <CircleCheck className="subject-check" size={22} strokeWidth={2.4} />
            {subject}
          </li>
        ))}
      </ul>
      <BooksIllustration className="subjects-illustration" />
    </section>
  );
}
