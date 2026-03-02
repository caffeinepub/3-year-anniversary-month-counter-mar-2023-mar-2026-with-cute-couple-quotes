import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import type { MonthInfo } from '@/lib/monthRange';
import { getQuoteForMonth } from '@/lib/quotes';
import { assetUrl } from '@/lib/assetUrl';

interface MonthTimelineProps {
  months: MonthInfo[];
  selectedMonthKey: string;
  onMonthClick: (month: MonthInfo) => void;
}

export function MonthTimeline({ months, selectedMonthKey, onMonthClick }: MonthTimelineProps) {
  const monthRefs = useRef<{ [key: string]: HTMLDivElement | null }>({});

  useEffect(() => {
    const selectedElement = monthRefs.current[selectedMonthKey];
    if (selectedElement) {
      selectedElement.scrollIntoView({
        behavior: 'smooth',
        block: 'center',
      });
    }
  }, [selectedMonthKey]);

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {months.map((month, index) => {
        const isSelected = month.key === selectedMonthKey;
        const quote = getQuoteForMonth(index);

        return (
          <div
            key={month.key}
            ref={(el) => {
              monthRefs.current[month.key] = el;
            }}
            id={`month-${month.key}`}
            className="animate-fade-in"
            style={{ animationDelay: `${Math.min(index * 0.05, 1)}s` }}
          >
            <Card
              className={`transition-all duration-300 cursor-pointer ${
                isSelected
                  ? 'shadow-romantic border-primary/40 scale-[1.01]'
                  : 'hover:shadow-soft hover:border-primary/30'
              }`}
              onClick={() => onMonthClick(month)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onMonthClick(month);
                }
              }}
              tabIndex={0}
              role="button"
              aria-label={`Open love letter for ${month.label}`}
            >
              <CardContent className="p-8 md:p-10">
                <div className="flex items-start gap-5">
                  <div className="flex-shrink-0">
                    <img
                      src={assetUrl('assets/generated/heart-icon.dim_128x128.png')}
                      alt="Heart"
                      className={`w-12 h-12 md:w-14 md:h-14 transition-all duration-300 ${
                        isSelected ? 'opacity-100' : 'opacity-80'
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-2xl md:text-3xl font-serif font-bold text-primary mb-3">
                      {month.label}
                    </h3>
                    <p className="text-base md:text-lg text-muted-foreground leading-relaxed italic">
                      "{quote}"
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );
      })}
    </div>
  );
}
