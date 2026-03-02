import { useState, useEffect, useRef } from 'react';
import { Heart } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { MonthNavigator } from '@/components/MonthNavigator';
import { MonthTimeline } from '@/components/MonthTimeline';
import { LoveLetterModal } from '@/components/LoveLetterModal';
import { PickAGiftWheel } from '@/components/PickAGiftWheel';
import { ShareLinkControl } from '@/components/ShareLinkControl';
import { assetUrl } from '@/lib/assetUrl';
import {
  generateMonthRange,
  getMonthRangeStatus,
  getStartMonth,
  getEndMonth,
  type MonthInfo,
} from '@/lib/monthRange';

function App() {
  const months = generateMonthRange();
  const status = getMonthRangeStatus(months);
  const startMonth = getStartMonth();
  const endMonth = getEndMonth();

  // Initialize selected month
  const [selectedMonthKey, setSelectedMonthKey] = useState<string>(() => {
    if (status.status === 'in-range' && status.currentMonth) {
      return status.currentMonth.key;
    } else if (status.status === 'not-started') {
      return months[0].key;
    } else {
      return months[months.length - 1].key;
    }
  });

  // Love letter modal state
  const [openedMonth, setOpenedMonth] = useState<MonthInfo | null>(null);
  const lastClickedElementRef = useRef<HTMLElement | null>(null);

  // Scroll to selected month on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      const element = document.getElementById(`month-${selectedMonthKey}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const handleMonthClick = (month: MonthInfo) => {
    // Store reference to the clicked element for focus restoration
    lastClickedElementRef.current = document.activeElement as HTMLElement;
    setOpenedMonth(month);
  };

  const handleCloseModal = () => {
    setOpenedMonth(null);
    // Restore focus to the last clicked element after animation
    setTimeout(() => {
      if (lastClickedElementRef.current) {
        lastClickedElementRef.current.focus();
      }
    }, 300); // Wait for exit animation
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Background pattern */}
      <div
        className="fixed inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url(${assetUrl('assets/generated/hearts-pattern.dim_1024x1024.png')})`,
          backgroundRepeat: 'repeat',
          backgroundSize: '400px 400px',
        }}
      />

      {/* Content */}
      <div className="relative">
        {/* Hero Section */}
        <header className="container mx-auto px-4 py-16 md:py-24">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center justify-center gap-3 mb-6">
                <Heart className="w-7 h-7 md:w-9 md:h-9 text-primary fill-primary" />
                <h1 className="text-5xl md:text-7xl font-serif font-bold text-primary tracking-tight">
                  Our Journey
                </h1>
                <Heart className="w-7 h-7 md:w-9 md:h-9 text-primary fill-primary" />
              </div>
              <p className="text-xl md:text-2xl text-muted-foreground font-light">
                Celebrating three beautiful years together
              </p>
            </div>

            {/* Hero Image */}
            <div className="relative w-full max-w-3xl mx-auto mb-16 rounded-3xl overflow-hidden shadow-romantic">
              <img
                src={assetUrl('assets/generated/anniversary-hero.dim_1600x900.png')}
                alt="Anniversary celebration"
                className="w-full h-auto"
                style={{ aspectRatio: '16/9' }}
              />
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
              <Card className="shadow-soft border-border/50">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-3">
                    {startMonth.label}
                  </div>
                  <div className="text-sm uppercase tracking-wider text-muted-foreground">Our Beginning</div>
                </CardContent>
              </Card>

              <Card className="shadow-romantic border-primary/40">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-3">
                    {status.totalMonths}
                  </div>
                  <div className="text-sm uppercase tracking-wider text-muted-foreground">Months Together</div>
                </CardContent>
              </Card>

              <Card className="shadow-soft border-border/50">
                <CardContent className="p-8 text-center">
                  <div className="text-4xl md:text-5xl font-serif font-bold text-primary mb-3">
                    {endMonth.label}
                  </div>
                  <div className="text-sm uppercase tracking-wider text-muted-foreground">Three Year Mark</div>
                </CardContent>
              </Card>
            </div>

            {/* Progress indicator - generic, no month name */}
            {status.status === 'in-range' && status.currentMonth && (
              <Card className="shadow-soft border-border/50 mb-12">
                <CardContent className="p-6 md:p-8 text-center">
                  <div className="text-lg md:text-xl text-muted-foreground mb-2">
                    Month {(status.currentMonthIndex ?? 0) + 1} of {status.totalMonths}
                  </div>
                  <div className="w-full max-w-md mx-auto mt-4">
                    <div className="h-2 bg-muted rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-500"
                        style={{ width: `${((status.currentMonthIndex ?? 0) + 1) / status.totalMonths * 100}%` }}
                      />
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}

            {status.status === 'not-started' && (
              <Card className="shadow-soft border-border/50 mb-12">
                <CardContent className="p-6 md:p-8 text-center">
                  <div className="text-lg md:text-xl text-muted-foreground">
                    Our journey begins in {startMonth.label}
                  </div>
                </CardContent>
              </Card>
            )}

            {status.status === 'complete' && (
              <Card className="shadow-romantic border-primary/40 mb-12">
                <CardContent className="p-6 md:p-8 text-center">
                  <div className="text-2xl md:text-3xl font-serif font-bold text-primary mb-2">
                    Three Years Complete
                  </div>
                  <div className="text-base md:text-lg text-muted-foreground">
                    What an incredible journey together
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </header>

        {/* Navigation */}
        <section className="container mx-auto px-4 py-6 sticky top-0 bg-background/95 backdrop-blur-md z-10 border-b border-border/50">
          <MonthNavigator
            months={months}
            selectedMonthKey={selectedMonthKey}
            onMonthChange={setSelectedMonthKey}
          />
        </section>

        {/* Timeline */}
        <main className="container mx-auto px-4 py-16 md:py-20">
          <MonthTimeline
            months={months}
            selectedMonthKey={selectedMonthKey}
            onMonthClick={handleMonthClick}
          />
        </main>

        {/* Pick a Gift Wheel */}
        <PickAGiftWheel />

        {/* Footer */}
        <footer className="container mx-auto px-4 py-12 mt-24 border-t border-border/50">
          <div className="space-y-6">
            {/* Share Control */}
            <div className="flex justify-center">
              <ShareLinkControl />
            </div>

            {/* Attribution */}
            <div className="text-center text-sm text-muted-foreground">
              <p className="flex items-center justify-center gap-2 flex-wrap">
                © {new Date().getFullYear()} · Built with{' '}
                <Heart className="w-4 h-4 text-primary fill-primary inline" /> using{' '}
                <a
                  href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
                    typeof window !== 'undefined' ? window.location.hostname : 'anniversary-app'
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline transition-colors"
                >
                  caffeine.ai
                </a>
              </p>
            </div>
          </div>
        </footer>
      </div>

      {/* Love Letter Modal */}
      {openedMonth && (
        <LoveLetterModal
          isOpen={!!openedMonth}
          onClose={handleCloseModal}
          monthLabel={openedMonth.label}
          monthKey={openedMonth.key}
        />
      )}
    </div>
  );
}

export default App;
