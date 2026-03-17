import { google } from 'googleapis';

function getAuth() {
  const credentials = JSON.parse(import.meta.env.GOOGLE_SERVICE_ACCOUNT_JSON ?? process.env.GOOGLE_SERVICE_ACCOUNT_JSON ?? 'undefined');
  return new google.auth.GoogleAuth({
    credentials,
    scopes: ['https://www.googleapis.com/auth/webmasters.readonly'],
  });
}

export interface GscMetrics {
  clicks: number;
  impressions: number;
  ctr: number;
  position: number;
}

export interface GscRow extends GscMetrics {
  date?: string;
  query?: string;
  page?: string;
}

export async function getGscSummary(startDate: string, endDate: string): Promise<GscMetrics> {
  const auth = getAuth();
  const sc = google.searchconsole({ version: 'v1', auth });
  const siteUrl = import.meta.env.GSC_SITE_URL ?? process.env.GSC_SITE_URL;

  const res = await sc.searchanalytics.query({
    siteUrl,
    requestBody: {
      startDate,
      endDate,
      dimensions: [],
    },
  });

  const row = res.data.rows?.[0];
  return {
    clicks: row?.clicks ?? 0,
    impressions: row?.impressions ?? 0,
    ctr: row?.ctr ?? 0,
    position: row?.position ?? 0,
  };
}

export async function getGscByDate(startDate: string, endDate: string): Promise<GscRow[]> {
  const auth = getAuth();
  const sc = google.searchconsole({ version: 'v1', auth });
  const siteUrl = import.meta.env.GSC_SITE_URL ?? process.env.GSC_SITE_URL;

  const res = await sc.searchanalytics.query({
    siteUrl,
    requestBody: {
      startDate,
      endDate,
      dimensions: ['date'],
      rowLimit: 500,
    },
  });

  return (res.data.rows ?? []).map((r) => ({
    date: r.keys?.[0],
    clicks: r.clicks ?? 0,
    impressions: r.impressions ?? 0,
    ctr: r.ctr ?? 0,
    position: r.position ?? 0,
  }));
}

export async function getTopQueries(startDate: string, endDate: string, limit = 10): Promise<GscRow[]> {
  const auth = getAuth();
  const sc = google.searchconsole({ version: 'v1', auth });
  const siteUrl = import.meta.env.GSC_SITE_URL ?? process.env.GSC_SITE_URL;

  const res = await sc.searchanalytics.query({
    siteUrl,
    requestBody: {
      startDate,
      endDate,
      dimensions: ['query'],
      rowLimit: limit,
      orderBy: [{ fieldName: 'clicks', sortOrder: 'DESCENDING' }],
    },
  });

  return (res.data.rows ?? []).map((r) => ({
    query: r.keys?.[0],
    clicks: r.clicks ?? 0,
    impressions: r.impressions ?? 0,
    ctr: r.ctr ?? 0,
    position: r.position ?? 0,
  }));
}

export async function getTopPages(startDate: string, endDate: string, limit = 10): Promise<GscRow[]> {
  const auth = getAuth();
  const sc = google.searchconsole({ version: 'v1', auth });
  const siteUrl = import.meta.env.GSC_SITE_URL ?? process.env.GSC_SITE_URL;

  const res = await sc.searchanalytics.query({
    siteUrl,
    requestBody: {
      startDate,
      endDate,
      dimensions: ['page'],
      rowLimit: limit,
      orderBy: [{ fieldName: 'clicks', sortOrder: 'DESCENDING' }],
    },
  });

  return (res.data.rows ?? []).map((r) => ({
    page: r.keys?.[0],
    clicks: r.clicks ?? 0,
    impressions: r.impressions ?? 0,
    ctr: r.ctr ?? 0,
    position: r.position ?? 0,
  }));
}
