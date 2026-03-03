import { useState } from 'react';
import { X, ArrowRight } from 'lucide-react';

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[60] bg-charcoal-900 text-cream-100 text-[12px] sm:text-sm py-2 px-4">
      <div className="container-brand flex items-center justify-center gap-2 relative">
        <span className="font-sans font-light tracking-wide text-center">
          Промокоды и специальные предложения — в нашем Telegram-канале
        </span>
        <a
          href="https://t.me/aurea_jewelry"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 ml-2 font-medium text-gold-300 hover:text-gold-400 transition-colors duration-200 whitespace-nowrap"
        >
          Перейти <ArrowRight size={13} />
        </a>
        <button
          onClick={() => setVisible(false)}
          className="absolute right-0 p-1 text-cream-400 hover:text-cream-100 transition-colors"
          aria-label="Закрыть"
        >
          <X size={14} />
        </button>
      </div>
    </div>
  );
}
