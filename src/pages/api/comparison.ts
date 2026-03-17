import type { APIRoute } from 'astro';
import { getGscSummary, getGscByDate } from '../../lib/gsc';
import { getGa4Summary, getGa4ByDate } from '../../lib/ga4';
import { getPreviousPeriod, defaultDateRange } from '../../lib/dates';

export const GET: APIRoute = async ({ url }) => {
  try {
    const params = url.searchParams;
    const { start: defaultStart, end: defaultEnd } = defaultDateRange();
    const startDate = params.get('startDate') ?? defaultStart;
    const endDate = params.get('endDate') ?? defaultEnd;
    const { prevStart, prevEnd } = getPreviousPeriod(startDate, endDate);

    const [currentGsc, prevGsc, currentGa4, prevGa4, currGscByDate, prevGscByDate, currGa4ByDate, prevGa4ByDate] = await Promise.all([
      getGscSummary(startDate, endDate),
      getGscSummary(prevStart, prevEnd),
      getGa4Summary(startDate, endDate),
      getGa4Summary(prevStart, prevEnd),
      getGscByDate(startDate, endDate),
      getGscByDate(prevStart, prevEnd),
      getGa4ByDate(startDate, endDate),
      getGa4ByDate(prevStart, prevEnd),
    ]);

    return new Response(
      JSON.stringify({
        current: { ...currentGsc, ...currentGa4 },
        previous: { ...prevGsc, ...prevGa4 },
        prevStart,
        prevEnd,
        trend: {
          currGsc: currGscByDate,
          prevGsc: prevGscByDate,
          currGa4: currGa4ByDate,
          prevGa4: prevGa4ByDate,
        },
      }),
      { headers: { 'Content-Type': 'application/json' } }
    );
  } catch (e: any) {
    return new Response(JSON.stringify({ error: e.message }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' },
    });
  }
};
