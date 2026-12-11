import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'fs';
import path from 'path';
import { getUploadsDir, saveUploadedResume } from './store';

test('saveUploadedResume stores PDF files and rejects unsupported formats', () => {
  const samplePdf = Buffer.from('%PDF-1.4\n1 0 obj\n<<>>\nendobj\ntrailer\n<<>>\n%%EOF').toString(
    'base64'
  );
  const url = saveUploadedResume('Curriculo Ingrid.pdf', `data:application/pdf;base64,${samplePdf}`);
  assert.match(url, /^\/uploads\/cv_Curriculo_Ingrid_\d+\.pdf$/);

  const savedFile = path.join(getUploadsDir(), path.basename(url));
  assert.equal(fs.existsSync(savedFile), true);
  fs.unlinkSync(savedFile);

  assert.throws(
    () =>
      saveUploadedResume(
        'malicious.html',
        `data:text/html;base64,${Buffer.from('<script>alert(1)</script>').toString('base64')}`
      ),
    /Formato não suportado/
  );
});
