import { docsLlms } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  const file = await docsLlms.serve('/llms-full.txt');
  const body = file ? await file.text() : '';

  return new Response(
    `# Nhatcapdang UI

> Full Nhatcapdang docs for crawlers and coding agents. Nhatcapdang UI is a free, open-source library of animated React components.

${body}`,
    {
      headers: {
        'content-type': 'text/plain; charset=utf-8',
      },
    },
  );
}
