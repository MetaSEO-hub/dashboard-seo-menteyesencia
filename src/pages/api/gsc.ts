import type { APIRoute } from 'astro';
import { getGscSummary, getGscByDate, getTopQueries, getTopPages } from '../../lib/gsc';
import { defaultDateRange } from '../../lib/dates';

export const GET: APIRoute = async ({ url }) => {
  try {
    const params = url.searchParams;
    const { start: defaultStart, end: defaultEnd } = defaultDateRange();
    const startDate = params.get('startDate') ?? defaultStart;
    const endDate = params.get('endDate') ?? defaultEnd;

    const [summary, byDate, queries, pages] = await Promise.all([
      getGscSummary(startDate, endDate),
      getGscByDate(startDate, endDate),
      getTopQueries(startDate, endDate, 10),
      getTopPages(startDate, endDate, 10),
    ]);

    return new Response(JSON.stringify({ summary, byDate, queries, pages }), {
      headers: { 'Content-Type': 'application/json' },
    });
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
