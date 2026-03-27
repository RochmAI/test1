const fs = require('fs');
const path = require('path');

const targetDir = path.join('c:', 'Users', 'Bart', 'Desktop', 'Ezzzz Labs', 'Naitez', 'Website', 'app', '[locale]');

const patchFile = (filePath) => {
  let content = fs.readFileSync(filePath, 'utf-8');
  if (content.includes('setRequestLocale') && content.includes('generateStaticParams')) return;

  const hasParams = content.includes('({ params })') || content.match(/export default async function \w+\(.*params.*\)/);

  let newContent = content;

  // 1. Add generateStaticParams and requestLocale imports if missing
  if (!content.includes('setRequestLocale')) {
    newContent = "import { setRequestLocale } from 'next-intl/server';\n" + newContent;
  }
  if (!content.includes('import { routing }')) {
    // For blog/[slug], generateStaticParams is different, so we skip standard routing injection there
    if (!filePath.includes('[slug]')) {
      newContent = "import { routing } from '@/i18n/routing';\n\nexport function generateStaticParams() {\n  return routing.locales.map((locale) => ({ locale }));\n}\n\n" + newContent;
    }
  }

  // 2. Modify component signature to await locale
  if (!content.includes('await params') && !filePath.includes('[slug]')) {
    newContent = newContent.replace(
      /export default function (\w+)\(\)/,
      "export default async function $1({ params }: { params: Promise<{ locale: string }> }) {\n  const { locale } = await params;\n  setRequestLocale(locale);"
    );
  } else if (!content.includes('await params') && filePath.includes('[slug]')) {
    // This script won't try to automatically guess blog/[slug]/page.tsx signature, we'll patch that manually.
  }

  fs.writeFileSync(filePath, newContent, 'utf-8');
  console.log('Patched:', filePath);
};

const walk = (dir) => {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      walk(fullPath);
    } else if (file === 'page.tsx' && !fullPath.includes('[slug]')) {
      patchFile(fullPath);
    }
  }
};

walk(targetDir);
console.log('Patch complete.');
