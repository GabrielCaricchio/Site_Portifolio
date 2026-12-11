import { ExternalLink, FileText, Trash2, Upload } from 'lucide-react';
import { useState, type ChangeEvent } from 'react';

interface ResumeUploaderFieldProps {
  id: string;
  label: string;
  value: string;
  authToken?: string | null;
  onChange: (nextUrl: string) => void;
}

export function ResumeUploaderField({
  id,
  label,
  value,
  authToken,
  onChange,
}: ResumeUploaderFieldProps) {
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    setUploading(true);

    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result));
        reader.onerror = () => reject(new Error('Erro ao ler o arquivo selecionado.'));
        reader.readAsDataURL(file);
      });

      const res = await fetch('/api/upload-resume', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify({ filename: file.name, dataUrl }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Erro ao enviar arquivo do currículo.');
      }
      onChange(json.url);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Falha no upload.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  return (
    <div className="space-y-3">
      <label htmlFor={id} className="block text-xs font-semibold text-[var(--text-primary)]">
        {label}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Cole um link (Google Drive, PDF online...) ou envie um arquivo"
          className="min-h-[42px] flex-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-blood)] focus:outline-none"
        />
        <label className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-blood)] hover:border-[var(--accent-blood)] whitespace-nowrap shrink-0">
          <Upload className="h-4 w-4" aria-hidden="true" />
          <span>{uploading ? 'Enviando...' : 'Enviar Arquivo'}</span>
          <input
            type="file"
            accept=".pdf,.doc,.docx,.txt,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,text/plain,image/png,image/jpeg,image/webp"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
      </div>

      {uploadError && (
        <p role="alert" className="text-xs font-medium text-[var(--accent-blood)]">
          {uploadError}
        </p>
      )}

      {value ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--canvas)] px-3.5 py-2.5 text-xs">
          <div className="flex min-w-0 items-center gap-2 text-[var(--text-primary)]">
            <FileText className="h-4 w-4 shrink-0 text-[var(--accent-blood)]" aria-hidden="true" />
            <span className="truncate font-medium">{value}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <a
              href={value}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[34px] items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--surface)] px-2.5 font-semibold text-[var(--text-primary)] hover:border-[var(--accent-blood)]"
            >
              <span>Visualizar</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => onChange('')}
              aria-label="Remover currículo anexado"
              className="inline-flex min-h-[34px] items-center gap-1 rounded-md border border-[var(--border-hairline)] bg-[var(--surface)] px-2.5 font-semibold text-[var(--accent-blood)] hover:border-[var(--accent-blood)] cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Remover</span>
            </button>
          </div>
        </div>
      ) : (
        <p className="text-xs text-[var(--text-secondary)]">
          Formatos aceitos para upload: PDF, DOC, DOCX, TXT ou imagem (até 8 MB). Sem arquivo ou link
          definido, o botão público exibe o resumo automático do currículo.
        </p>
      )}
    </div>
  );
}
