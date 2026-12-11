import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_PORTFOLIO_DATA } from '../shared/defaultPortfolio';
import { normalizePortfolioData } from '../shared/portfolioLogic';
import type { PortfolioData } from '../shared/types';

export function usePortfolio() {
  const [data, setData] = useState<PortfolioData>(DEFAULT_PORTFOLIO_DATA);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch('/api/portfolio');
      if (!res.ok) throw new Error('Falha ao carregar dados do portfólio.');
      const json = (await res.json()) as PortfolioData;
      setData(normalizePortfolioData(json));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao carregar dados.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  useEffect(() => {
    document.title = data.seo.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', data.seo.description);

    const root = document.documentElement;
    root.style.setProperty('--accent-blood-light', data.theme.accentHex || '#9E0B16');
    root.style.setProperty('--accent-blood-dark', data.theme.accentDarkHex || '#E0313D');
  }, [data.seo.title, data.seo.description, data.theme.accentHex, data.theme.accentDarkHex]);

  const save = useCallback(
    async (nextData: PortfolioData, authToken: string | null): Promise<PortfolioData> => {
      const res = await fetch('/api/portfolio', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify(nextData),
      });
      const body = await res.json();
      if (!res.ok) {
        const err = new Error(body.error || 'Não foi possível salvar as alterações.') as Error & {
          status?: number;
        };
        err.status = res.status;
        throw err;
      }
      const normalized = normalizePortfolioData(body);
      setData(normalized);
      return normalized;
    },
    []
  );

  const resetToDefault = useCallback(async (authToken: string | null): Promise<PortfolioData> => {
    const res = await fetch('/api/portfolio/reset', {
      method: 'POST',
      headers: authToken ? { Authorization: `Bearer ${authToken}` } : {},
    });
    const body = await res.json();
    if (!res.ok) {
      const err = new Error(body.error || 'Erro ao restaurar padrões.') as Error & {
        status?: number;
      };
      err.status = res.status;
      throw err;
    }
    const normalized = normalizePortfolioData(body);
    setData(normalized);
    return normalized;
  }, []);

  return {
    data,
    setData,
    loading,
    error,
    refresh,
    save,
    resetToDefault,
  };
}
