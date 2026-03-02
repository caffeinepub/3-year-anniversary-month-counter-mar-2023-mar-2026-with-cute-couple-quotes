import { X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from '@/components/ui/dialog';
import { getLoveLetterForMonth } from '@/lib/loveLetterCopy';

interface LoveLetterModalProps {
  isOpen: boolean;
  onClose: () => void;
  monthLabel: string;
  monthKey: string;
}

export function LoveLetterModal({ isOpen, onClose, monthLabel, monthKey }: LoveLetterModalProps) {
  const letterContent = getLoveLetterForMonth(monthKey);
  
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[85vh] overflow-y-auto animate-modal-in data-[state=closed]:animate-modal-out">
        <DialogHeader>
          <DialogTitle className="text-3xl md:text-4xl font-serif text-primary text-center mb-6">
            {monthLabel}
          </DialogTitle>
          <DialogClose className="absolute right-4 top-4 rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
            <X className="h-4 w-4" />
            <span className="sr-only">Close</span>
          </DialogClose>
        </DialogHeader>
        
        <div className="mt-4">
          <div className="bg-gradient-to-br from-primary/5 to-secondary/5 rounded-2xl p-10 md:p-12 shadow-soft">
            <div className="prose prose-lg max-w-none">
              <div className="font-serif text-foreground/90 whitespace-pre-line leading-relaxed text-base md:text-lg">
                {letterContent}
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
