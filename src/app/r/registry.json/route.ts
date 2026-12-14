import { loadRegistry } from 'shadcn/registry'

export const dynamic = 'force-dynamic'

export async function GET() {
	try {
		const registry = await loadRegistry({ cwd: process.cwd() })

		return Response.json(registry)
	} catch (error) {
		console.error(error)

		return Response.json(
			{ error: 'Failed to load registry.' },
			{ status: 500 },
		)
	}
}
