import { Armchair, Award, Fish, HeartHandshake } from 'lucide-react';
import { COPY, Language } from '../data/restaurantData';

interface WhyChooseUsSectionProps {
  language: Language;
}

export function WhyChooseUsSection({ language }: WhyChooseUsSectionProps) {
  const t = COPY[language].why;
  const icons = [Fish, HeartHandshake, Armchair, Award];

  return (
    <section className="py-20 md:py-24 bg-surface-container relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="text-xs font-semibold text-secondary uppercase tracking-widest block mb-3">
            {t.kicker}
          </span>
          <h2 className="font-display text-3xl sm:text-4xl leading-tight font-medium text-primary-container [text-wrap:balance]">
            {t.heading}
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.items.map((item, idx) => {
            const Icon = icons[idx];
            return (
              <div
                key={item.title}
                className="bg-surface-container-lowest p-8 rounded-xl ocean-shadow text-center hover:-translate-y-1 transition-transform duration-300"
              >
                <div className="w-14 h-14 mx-auto mb-5 rounded-full bg-surface-container-low text-secondary flex items-center justify-center">
                  <Icon className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-medium text-primary-container mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
