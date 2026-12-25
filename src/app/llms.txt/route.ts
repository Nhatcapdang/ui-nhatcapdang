import { docsLlms } from '@/lib/source';

export const revalidate = false;

export async function GET() {
  const file = await docsLlms.serve('/llms.txt');
  const body = file ? await file.text() : '';

  return new Response(
    `# Nhatcapdang UI

> Nhatcapdang UI is a free, open-source library of animated React components for design engineers. Built with Tailwind CSS, Motion, and shadcn/ui.

${body}`,
    {
      headers: {
        'content-type': 'text/plain; charset=utf-8',
      },
    },
  );
}
