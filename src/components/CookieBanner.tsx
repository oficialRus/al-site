import { useState, useEffect } from 'react';
import { Cookie } from 'lucide-react';

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const accepted = localStorage.getItem('aurea_cookies');
    if (!accepted) {
      setTimeout(() => setVisible(true), 1500);
    }
  }, []);

  const accept = () => {
    localStorage.setItem('aurea_cookies', 'true');
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-4 right-4 sm:left-auto sm:right-6 sm:max-w-sm z-[100] animate-slide-up">
      <div className="bg-cream-100 border border-cream-300 rounded-2xl p-4 shadow-[0_8px_40px_rgba(0,0,0,0.12)]">
        <div className="flex items-start gap-3">
          <Cookie size={18} className="text-gold-400 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm text-charcoal-900 font-medium mb-1">Мы используем cookie</p>
            <p className="text-xs text-mocha-400 leading-relaxed">
              Для удобства навигации и анализа трафика. Продолжая использовать сайт, вы соглашаетесь.
            </p>
          </div>
        </div>
        <div className="flex gap-2 mt-3 ml-7">
          <button
            onClick={accept}
            className="btn-primary py-2 px-4 text-xs"
          >
            Хорошо
          </button>
          <button
            onClick={accept}
            className="text-xs text-mocha-400 hover:text-charcoal-900 transition-colors px-2"
          >
            Узнать больше
          </button>
        </div>
      </div>
    </div>
  );
}
