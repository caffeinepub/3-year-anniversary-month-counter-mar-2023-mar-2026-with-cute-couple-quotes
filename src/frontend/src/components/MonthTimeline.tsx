import { useEffect, useRef } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import type { MonthInfo } from '@/lib/monthRange';
import { getQuoteForMonth } from '@/lib/quotes';

interface MonthTimelineProps {
  months: MonthInfo[];
  selectedMonthKey: string;
}

export function MonthTimeline({ months, selectedMonthKey }: MonthTimelineProps) {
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
              className={`transition-all duration-300 ${
                isSelected
                  ? 'shadow-romantic border-primary/50 scale-[1.02]'
                  : 'hover:shadow-soft'
              }`}
            >
              <CardContent className="p-6 md:p-8">
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <img
                      src="/assets/generated/heart-icon.dim_128x128.png"
                      alt="Heart"
                      className={`w-10 h-10 md:w-12 md:h-12 transition-all duration-300 ${
                        isSelected ? 'animate-pulse-soft' : ''
                      }`}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline justify-between gap-4 mb-3">
                      <h3 className="text-xl md:text-2xl font-serif font-semibold text-primary">
                        {month.label}
                      </h3>
                      <span className="text-sm text-muted-foreground whitespace-nowrap">
                        Month {index + 1}
                      </span>
                    </div>
                    <p className="text-base md:text-lg text-foreground/90 italic leading-relaxed">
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
