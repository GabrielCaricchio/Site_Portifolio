import { Upload } from 'lucide-react';
import { useState, type ChangeEvent } from 'react';

interface ImageUploaderFieldProps {
  id: string;
  label: string;
  value: string;
  authToken?: string | null;
  onChange: (nextUrl: string) => void;
}

export function ImageUploaderField({
  id,
  label,
  value,
  authToken,
  onChange,
}: ImageUploaderFieldProps) {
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

      const res = await fetch('/api/upload', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...(authToken ? { Authorization: `Bearer ${authToken}` } : {}),
        },
        body: JSON.stringify({ filename: file.name, dataUrl }),
      });
      const json = await res.json();
      if (!res.ok) {
        throw new Error(json.error || 'Erro ao enviar imagem.');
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
    <div className="space-y-2">
      <label htmlFor={id} className="block text-xs font-semibold text-[var(--text-primary)]">
        {label}
      </label>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder="/uploads/foto.jpg ou https://..."
          className="min-h-[42px] flex-1 rounded-lg border border-[var(--border-hairline)] bg-[var(--canvas)] px-3 py-2 text-sm text-[var(--text-primary)] focus:border-[var(--accent-blood)] focus:outline-none"
        />
        <label className="inline-flex min-h-[42px] cursor-pointer items-center justify-center gap-2 rounded-lg border border-[var(--border-hairline)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--accent-blood)] hover:border-[var(--accent-blood)] whitespace-nowrap shrink-0">
          <Upload className="h-4 w-4" aria-hidden="true" />
          <span>{uploading ? 'Enviando...' : 'Enviar Foto'}</span>
          <input
            type="file"
            accept="image/png,image/jpeg,image/webp,image/gif"
            onChange={handleFileChange}
            className="sr-only"
          />
        </label>
      </div>
      {uploadError && (
        <p className="text-xs font-medium text-[var(--accent-blood)]">{uploadError}</p>
      )}
      {value && (
        <div className="mt-2 h-24 w-36 overflow-hidden rounded-lg border border-[var(--border-hairline)] bg-[var(--surface-muted)]">
          <img
            src={value}
            alt="Pré-visualização"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>
      )}
    </div>
  );
}
