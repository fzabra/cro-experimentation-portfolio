export type AnalyticsEvent = {
  name: string;
  payload?: Record<string, unknown>;
  timestamp: string;
};

export const trackEvent = (name: string, payload?: Record<string, unknown>) => {
  const event: AnalyticsEvent = {
    name,
    payload,
    timestamp: new Date().toISOString()
  };

  if (typeof window !== 'undefined') {
    const current = window.localStorage.getItem('cro_analytics_events');
    const history: AnalyticsEvent[] = current ? JSON.parse(current) : [];
    history.push(event);
    window.localStorage.setItem('cro_analytics_events', JSON.stringify(history));
  }

  console.log('[FakeAnalytics]', event);
};
