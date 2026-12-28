import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { useI18n } from '../lib/i18n';
import type { Lang } from '../lib/content';

function formatMoscow(lang: Lang): string {
  try {
    return new Intl.DateTimeFormat(lang === 'ru' ? 'ru-RU' : 'en-GB', {
      timeZone: 'Europe/Moscow',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    }).format(new Date());
  } catch {
    return '--:--:--';
  }
}

export default function Footer() {
  const { t, lang } = useI18n();
  const [time, setTime] = useState(() => formatMoscow(lang));

  useEffect(() => {
    setTime(formatMoscow(lang));
    const id = window.setInterval(() => setTime(formatMoscow(lang)), 1000);
    return () => window.clearInterval(id);
  }, [lang]);

  return (
    <footer className="relative border-t border-line bg-bg/80">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-5 px-4 py-8 md:flex-row md:items-center md:justify-between md:px-8">
        <div className="flex flex-col gap-1 text-sm text-muted">
          <span className="font-semibold text-ink">{t.footer.rights}</span>
          <span className="text-xs">{t.footer.made}</span>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-mono text-[11px] uppercase tracking-wider text-muted">
            {t.footer.timeLabel}{' '}
            <span className="font-bold text-em tabular-nums">{time}</span>
          </span>
          <a
            href="#top"
            aria-label={t.footer.top}
            className="grid h-10 w-10 place-items-center rounded-full border border-line bg-panel text-ink transition-colors hover:border-am hover:text-am"
          >
            <ArrowUp className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
