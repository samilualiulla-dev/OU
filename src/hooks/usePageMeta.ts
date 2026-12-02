import { useEffect } from 'react';

const SUFFIX = 'OU — Өрнек Арт';

/** Заголовок вкладки и meta description для каждой страницы */
export function usePageMeta(title: string | null, description?: string) {
  useEffect(() => {
    document.title = title ? `${title} | ${SUFFIX}` : `${SUFFIX}. Казахский орнамент в повседневной одежде`;
    if (description) {
      document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    }
  }, [title, description]);
}
