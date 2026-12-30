import { Activity, Braces, RefreshCw, Server, Clock3 } from 'lucide-react';
import { useHealth } from '../hooks/useHealth';
import { endpoint } from '../services/health';
import { Stack } from '../components/Stack';

export function Dashboard() {
  const { result, refresh } = useHealth();
  const response = result?.response;
  const data = response?.data;
  const state = data ? 'healthy' : result ? 'offline' : 'pending';
  return (
    <>
      <div className="heading">
        <div>
          <h1>Dashboard</h1>
          <p>Platform overview and service health</p>
        </div>
        <button className="refresh" onClick={refresh} disabled={!result}>
          <RefreshCw size={16} />
          Refresh
        </button>
      </div>
      <section className="hero">
        <Stack />
        <div role="status">
          <h2>
            <Activity />
            Backend health
          </h2>
          <div className={'status ' + state}>
            <i />
            {data ? 'Operational' : result ? 'Unavailable' : 'Checking…'}
          </div>
          <p>
            {data
              ? 'The backend API is responding normally.'
              : result
                ? 'Check the API server and try again.'
                : 'Waiting for the health endpoint.'}
          </p>
          <small>
            <Clock3 size={15} />
            {result ? 'Last checked ' + result.time : 'Checking now'} · Every 30
            seconds
          </small>
        </div>
      </section>
      <div className="cards">
        <section>
          <h2>
            <Server />
            Service details
          </h2>
          <dl>
            {Object.entries({
              'Service name': data?.service,
              Version: data?.version,
              Status: data?.status,
              'Response time': response && response.ms + ' ms',
            }).map(([key, value]) => (
              <div key={key}>
                <dt>{key}</dt>
                <dd>
                  {key === 'Status' && value ? <b>{value}</b> : (value ?? '—')}
                </dd>
              </div>
            ))}
          </dl>
        </section>
        <section>
          <h2>
            <Braces />
            Health response
          </h2>
          <div className="request">
            <b>GET</b>
            <code>{endpoint}</code>
            {response && <span>{response.code} OK</span>}
          </div>
          <pre>
            {data ? (
              <>
                {'{\n'}
                {Object.entries(data).map(([key, value], i) => (
                  <span key={key}>
                    {' '}
                    <em>"{key}"</em>: <strong>{JSON.stringify(value)}</strong>
                    {i < 2 ? ',' : ''}
                    {'\n'}
                  </span>
                ))}
                {'}'}
              </>
            ) : result ? (
              'No valid response'
            ) : (
              'Waiting for response…'
            )}
          </pre>
        </section>
      </div>
    </>
  );
}
