import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Share2, Check, Copy } from 'lucide-react';
import { copyCurrentUrl } from '@/lib/shareLink';

export function ShareLinkControl() {
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [fallbackUrl, setFallbackUrl] = useState<string>('');
  const [showFallback, setShowFallback] = useState(false);

  const handleShare = async () => {
    const result = await copyCurrentUrl();
    
    if (result.success) {
      setStatus('success');
      setShowFallback(false);
      // Reset after 3 seconds
      setTimeout(() => setStatus('idle'), 3000);
    } else {
      setStatus('error');
      setFallbackUrl(result.url || '');
      setShowFallback(true);
    }
  };

  const handleCopyFallback = () => {
    // Select the text in the input
    const input = document.getElementById('fallback-url-input') as HTMLInputElement;
    if (input) {
      input.select();
      input.setSelectionRange(0, 99999); // For mobile devices
    }
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <Button
        onClick={handleShare}
        variant={status === 'success' ? 'default' : 'outline'}
        size="default"
        className="gap-2 transition-all"
        disabled={status === 'success'}
      >
        {status === 'success' ? (
          <>
            <Check className="w-4 h-4" />
            Link Copied!
          </>
        ) : (
          <>
            <Share2 className="w-4 h-4" />
            Share This Page
          </>
        )}
      </Button>

      {showFallback && (
        <div className="w-full max-w-md space-y-2 animate-fade-in">
          <p className="text-sm text-muted-foreground text-center">
            Please copy the URL manually:
          </p>
          <div className="flex gap-2">
            <input
              id="fallback-url-input"
              type="text"
              value={fallbackUrl}
              readOnly
              onClick={handleCopyFallback}
              className="flex-1 px-3 py-2 text-sm border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
            <Button
              onClick={handleCopyFallback}
              variant="outline"
              size="icon"
              className="flex-shrink-0"
              title="Select URL"
            >
              <Copy className="w-4 h-4" />
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
