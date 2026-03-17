import { google } from 'googleapis';
import { BetaAnalyticsDataClient } from '@google-analytics/data';

function getCredentials() {
  return JSON.parse(import.meta.env.GOOGLE_SERVICE_ACCOUNT_JSON ?? process.env.GOOGLE_SERVICE_ACCOUNT_JSON ?? 'undefined');
}

export interface Ga4Metrics {
  sessions: number;
  users: number;
  conversions: number;
}

export interface Ga4Row extends Ga4Metrics {
  date?: string;
  channel?: string;
}

function buildClient() {
  const credentials = getCredentials();
  return new BetaAnalyticsDataClient({ credentials });
}

export async function getGa4Summary(startDate: string, endDate: string): Promise<Ga4Metrics> {
  const client = buildClient();
  const propertyId = import.meta.env.GA4_PROPERTY_ID ?? process.env.GA4_PROPERTY_ID;

  const [response] = await client.runReport({
    property: `properties/${propertyId}`,
    dateRanges: [{ startDate, endDate }],
    metrics: [
      { name: 'sessions' },
      { name: 'totalUsers' },
      { name: 'conversions' },
    ],
  });

  const row = response.rows?.[0];
  return {
    sessions: Number(row?.metricValues?.[0]?.value ?? 0),
    users: Number(row?.metricValues?.[1]?.value ?? 0),
    conversions: Number(row?.metricValues?.[2]?.value ?? 0),
  };
}

export async function getGa4ByDate(startDate: string, endDate: string): Promise<Ga4Row[]> {
  const client = buildClient();
  const propertyId = import.meta.env.GA4_PROPERTY_ID ?? process.env.GA4_PROPERTY_ID;

  const [response] = await client.runReport({
    property: `properties/${propertyId}`,
    dateRanges: [{ startDate, endDate }],
    dimensions: [{ name: 'date' }],
    metrics: [
      { name: 'sessions' },
      { name: 'totalUsers' },
      { name: 'conversions' },
    ],
    orderBys: [{ dimension: { dimensionName: 'date' } }],
  });

  return (response.rows ?? []).map((r) => {
    const raw = r.dimensionValues?.[0]?.value ?? '';
    // GA4 returns YYYYMMDD, convert to YYYY-MM-DD
    const date = raw.length === 8 ? `${raw.slice(0, 4)}-${raw.slice(4, 6)}-${raw.slice(6, 8)}` : raw;
    return {
      date,
      sessions: Number(r.metricValues?.[0]?.value ?? 0),
      users: Number(r.metricValues?.[1]?.value ?? 0),
      conversions: Number(r.metricValues?.[2]?.value ?? 0),
    };
  });
}

export async function getGa4ByChannel(startDate: string, endDate: string): Promise<Ga4Row[]> {
  const client = buildClient();
  const propertyId = import.meta.env.GA4_PROPERTY_ID ?? process.env.GA4_PROPERTY_ID;

  const [response] = await client.runReport({
    property: `properties/${propertyId}`,
    dateRanges: [{ startDate, endDate }],
    dimensions: [{ name: 'sessionDefaultChannelGroup' }],
    metrics: [
      { name: 'sessions' },
      { name: 'totalUsers' },
      { name: 'conversions' },
    ],
    orderBys: [{ metric: { metricName: 'sessions' }, desc: true }],
    limit: 10,
  });

  return (response.rows ?? []).map((r) => ({
    channel: r.dimensionValues?.[0]?.value ?? '',
    sessions: Number(r.metricValues?.[0]?.value ?? 0),
    users: Number(r.metricValues?.[1]?.value ?? 0),
    conversions: Number(r.metricValues?.[2]?.value ?? 0),
  }));
}
