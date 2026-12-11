import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_PORTFOLIO_DATA } from './defaultPortfolio';
import {
  clampFontScale,
  filterProjects,
  generatePortfolioTextCv,
  isValidHexColor,
  normalizePortfolioData,
  validateContactMessage,
  validatePortfolioPayload,
} from './portfolioLogic';

test('filterProjects filters by status and search query', () => {
  const all = filterProjects(DEFAULT_PORTFOLIO_DATA.projects, 'Todos');
  assert.equal(all.length, DEFAULT_PORTFOLIO_DATA.projects.length);

  const inProgress = filterProjects(DEFAULT_PORTFOLIO_DATA.projects, 'Em Desenvolvimento');
  assert.equal(inProgress.length, 1);
  assert.equal(inProgress[0].title, 'NoteCore');

  const javaProjects = filterProjects(DEFAULT_PORTFOLIO_DATA.projects, 'Todos', 'Spring Boot');
  assert.equal(javaProjects.length, 1);
  assert.equal(javaProjects[0].id, 'proj-notecore');
});

test('clampFontScale enforces accessible min/max bounds', () => {
  assert.equal(clampFontScale(60), 87.5);
  assert.equal(clampFontScale(112.5), 112.5);
  assert.equal(clampFontScale(200), 150);
  assert.equal(clampFontScale(Number.NaN), 100);
});

test('isValidHexColor validates 6-digit hex colors', () => {
  assert.equal(isValidHexColor('#9E0B16'), true);
  assert.equal(isValidHexColor('#fff'), false);
  assert.equal(isValidHexColor('red'), false);
});

test('validatePortfolioPayload rejects empty required fields and sanitizes URLs', () => {
  const bad = structuredClone(DEFAULT_PORTFOLIO_DATA);
  bad.profile.fullName = '   ';
  const badRes = validatePortfolioPayload(bad);
  assert.equal(badRes.ok, false);

  const modified = structuredClone(DEFAULT_PORTFOLIO_DATA);
  modified.projects[0].repoUrl = 'javascript:alert(1)';
  const okRes = validatePortfolioPayload(modified);
  assert.equal(okRes.ok, true);
  if (okRes.ok) {
    assert.equal(okRes.data.projects[0].repoUrl, '');
  }
});

test('normalizePortfolioData merges partial data safely', () => {
  const merged = normalizePortfolioData({
    profile: { ...DEFAULT_PORTFOLIO_DATA.profile, brandName: 'Ingrid Dev' },
  });
  assert.equal(merged.profile.brandName, 'Ingrid Dev');
  assert.equal(merged.projects.length, DEFAULT_PORTFOLIO_DATA.projects.length);
});

test('validateContactMessage rejects invalid inputs and accepts valid ones', () => {
  assert.equal(validateContactMessage({ name: 'A', email: 'x@y.com', message: 'Olá tudo bem com você?' }).ok, false);
  assert.equal(validateContactMessage({ name: 'Ana', email: 'invalido', message: 'Olá tudo bem com você?' }).ok, false);
  assert.equal(validateContactMessage({ name: 'Ana', email: 'ana@dev.com', message: 'Curta' }).ok, false);
  const ok = validateContactMessage({
    name: 'Ana Silva',
    email: 'ana@dev.com',
    message: 'Gostaria de conversar sobre uma vaga Java.',
  });
  assert.equal(ok.ok, true);
});

test('generatePortfolioTextCv outputs real CV sections', () => {
  const cv = generatePortfolioTextCv(DEFAULT_PORTFOLIO_DATA);
  assert.match(cv, /INGRID MOTTA SANTOS/);
  assert.match(cv, /Humanazy Med/);
  assert.match(cv, /UNINASSAU Olinda/);
  assert.match(cv, /CERTIFICADOS/);
  assert.match(cv, /CERT-IMS-JAVA-2026/);
});

test('validatePortfolioPayload validates certificate names and sanitizes certificate URLs', () => {
  const validWithCert = structuredClone(DEFAULT_PORTFOLIO_DATA);
  validWithCert.certificates[0].imageUrl = 'javascript:alert(1)';
  validWithCert.certificates[0].credentialUrl = 'https://example.com/verify/123';
  const okRes = validatePortfolioPayload(validWithCert);
  assert.equal(okRes.ok, true);
  if (okRes.ok) {
    assert.equal(okRes.data.certificates[0].imageUrl, '');
    assert.equal(okRes.data.certificates[0].credentialUrl, 'https://example.com/verify/123');
  }

  const missingName = structuredClone(DEFAULT_PORTFOLIO_DATA);
  missingName.certificates[0].name = '   ';
  const badRes = validatePortfolioPayload(missingName);
  assert.equal(badRes.ok, false);
});

test('validatePortfolioPayload preserves safe resumeUrl and strips unsafe schemes', () => {
  const withExternalLink = structuredClone(DEFAULT_PORTFOLIO_DATA);
  withExternalLink.profile.resumeUrl = 'https://drive.google.com/file/d/123/view';
  const res1 = validatePortfolioPayload(withExternalLink);
  assert.equal(res1.ok, true);
  if (res1.ok) {
    assert.equal(res1.data.profile.resumeUrl, 'https://drive.google.com/file/d/123/view');
  }

  const withUploadedFile = structuredClone(DEFAULT_PORTFOLIO_DATA);
  withUploadedFile.profile.resumeUrl = '/uploads/cv_ingrid_123.pdf';
  const res2 = validatePortfolioPayload(withUploadedFile);
  assert.equal(res2.ok, true);
  if (res2.ok) {
    assert.equal(res2.data.profile.resumeUrl, '/uploads/cv_ingrid_123.pdf');
  }

  const withXss = structuredClone(DEFAULT_PORTFOLIO_DATA);
  withXss.profile.resumeUrl = 'javascript:alert(1)';
  const res3 = validatePortfolioPayload(withXss);
  assert.equal(res3.ok, true);
  if (res3.ok) {
    assert.equal(res3.data.profile.resumeUrl, '');
  }
});

