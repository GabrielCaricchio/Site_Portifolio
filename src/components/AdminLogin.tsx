import { ArrowLeft, Eye, EyeOff, Lock, ShieldCheck } from 'lucide-react';
import { useState, type FormEvent } from 'react';

interface AdminLoginProps {
  mode: 'env' | 'claimed' | 'unconfigured';
  onAuthenticated: (token: string) => void;
  onBackToSite: () => void;
}

export function AdminLogin({ mode, onAuthenticated, onBackToSite }: AdminLoginProps) {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const isSetup = mode === 'unconfigured';

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!password.trim()) {
      setError('Digite a senha de acesso.');
      return;
    }

    if (isSetup) {
      if (password.trim().length < 8) {
        setError('A senha inicial deve ter pelo menos 8 caracteres.');
        return;
      }
      if (password !== confirmPassword) {
        setError('As senhas digitadas não coincidem.');
        return;
      }
    }

    setSubmitting(true);
    try {
      const endpoint = isSetup ? '/api/admin/setup' : '/api/admin/login';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const body = await res.json();
      if (!res.ok || typeof body.token !== 'string') {
        throw new Error(body.error || 'Não foi possível autenticar.');
      }
      onAuthenticated(body.token);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Erro ao validar acesso.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--canvas)] px-4 py-10 text-[var(--text-primary)]">
      <div className="w-full max-w-md rounded-2xl border border-[var(--border-hairline)] bg-[var(--surface)] p-6 shadow-xl sm:p-8">
        <div className="mb-6 flex items-center justify-between gap-3 border-b border-[var(--border-hairline)] pb-4">
          <div className="flex items-center gap-2.5">
            {isSetup ? (
              <ShieldCheck className="h-5 w-5 text-[var(--accent-blood)]" aria-hidden="true" />
            ) : (
              <Lock className="h-5 w-5 text-[var(--accent-blood)]" aria-hidden="true" />
            )}
            <h1 className="font-display text-2xl font-bold">
              {isSetup ? 'Configurar Senha Admin' : 'Acesso Administrativo'}
            </h1>
          </div>
          <button
            type="button"
            onClick={onBackToSite}
            className="inline-flex min-h-[40px] items-center gap-1 rounded-lg border border-[var(--border-hairline)] px-3 text-xs font-semibold hover:border-[var(--accent-blood)] cursor-pointer"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Voltar</span>
          </button>
        </div>

        <p className="mb-5 text-sm leading-relaxed text-[var(--text-secondary)]">
          {isSetup
            ? 'Nenhuma senha foi definida nas variáveis de ambiente. Defina a senha inicial de administrador para proteger o editor.'
            : 'Informe a senha de administrador configurada no ambiente do servidor para editar o portfólio e visualizar mensagens.'}
        </p>

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <div>
            <label htmlFor="admin-password-input" className="mb-1.5 block text-xs font-semibold">
              {isSetup ? 'Nova senha (mínimo 8 caracteres)' : 'Senha de Administrador'}
            </label>
            <div className="relative">
              <input
                id="admin-password-input"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete={isSetup ? 'new-password' : 'current-password'}
                required
                placeholder="Digite sua senha"
                className="min-h-[44px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] pr-11 pl-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-blood)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
                className="absolute top-1/2 right-1.5 inline-flex min-h-[36px] min-w-[36px] -translate-y-1/2 items-center justify-center rounded-md text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
          </div>

          {isSetup && (
            <div>
              <label htmlFor="admin-password-confirm" className="mb-1.5 block text-xs font-semibold">
                Confirmar Senha
              </label>
              <input
                id="admin-password-confirm"
                type={showPassword ? 'text' : 'password'}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                autoComplete="new-password"
                required
                placeholder="Repita a senha"
                className="min-h-[44px] w-full rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 text-sm text-[var(--text-primary)] focus:border-[var(--accent-blood)] focus:outline-none"
              />
            </div>
          )}

          {error && (
            <div
              role="alert"
              className="rounded-lg border border-[var(--accent-blood)] bg-[var(--accent-blood-soft)] px-3.5 py-2.5 text-xs font-medium text-[var(--text-primary)]"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent-blood)] px-4 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-blood-hover)] disabled:opacity-60 cursor-pointer"
          >
            <Lock className="h-4 w-4" aria-hidden="true" />
            <span>
              {submitting
                ? 'Verificando...'
                : isSetup
                  ? 'Salvar Senha e Entrar'
                  : 'Entrar no Painel Admin'}
            </span>
          </button>
        </form>
      </div>
    </div>
  );
}
