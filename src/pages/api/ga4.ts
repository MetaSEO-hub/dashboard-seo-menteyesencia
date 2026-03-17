import type { APIRoute } from 'astro';
import { getGa4Summary, getGa4ByDate, getGa4ByChannel } from '../../lib/ga4';
import { defaultDateRange } from '../../lib/dates';

export const GET: APIRoute = async ({ url }) => {
  try {
    const params = url.searchParams;
    const { start: defaultStart, end: defaultEnd } = defaultDateRange();
    const startDate = params.get('startDate') ?? defaultStart;
    const endDate = params.get('endDate') ?? defaultEnd;

    const [summary, byDate, byChannel] = await Promise.all([
      getGa4Summary(startDate, endDate),
      getGa4ByDate(startDate, endDate),
      getGa4ByChannel(startDate, endDate),
    ]);

    return new Response(JSON.stringify({ summary, byDate, byChannel }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
