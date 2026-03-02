import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import type { MonthInfo } from '@/lib/monthRange';

interface MonthNavigatorProps {
  months: MonthInfo[];
  selectedMonthKey: string;
  onMonthChange: (monthKey: string) => void;
}

export function MonthNavigator({ months, selectedMonthKey, onMonthChange }: MonthNavigatorProps) {
  const currentIndex = months.findIndex(m => m.key === selectedMonthKey);

  const handlePrevious = () => {
    if (currentIndex > 0) {
      onMonthChange(months[currentIndex - 1].key);
    }
  };

  const handleNext = () => {
    if (currentIndex < months.length - 1) {
      onMonthChange(months[currentIndex + 1].key);
    }
  };

  return (
    <div className="flex items-center justify-center gap-4 flex-wrap">
      <Button
        variant="outline"
        size="icon"
        onClick={handlePrevious}
        disabled={currentIndex <= 0}
        className="rounded-lg border-border/60 hover:border-primary/40 transition-colors"
      >
        <ChevronLeft className="h-4 w-4" />
      </Button>

      <Select value={selectedMonthKey} onValueChange={onMonthChange}>
        <SelectTrigger className="w-[240px] rounded-lg border-border/60 hover:border-primary/40 transition-colors">
          <SelectValue placeholder="Select a month" />
        </SelectTrigger>
        <SelectContent>
          {months.map((month) => (
            <SelectItem key={month.key} value={month.key}>
              {month.label}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>

      <Button
        variant="outline"
        size="icon"
        onClick={handleNext}
        disabled={currentIndex >= months.length - 1}
        className="rounded-lg border-border/60 hover:border-primary/40 transition-colors"
      >
        <ChevronRight className="h-4 w-4" />
      </Button>
    </div>
  );
}
