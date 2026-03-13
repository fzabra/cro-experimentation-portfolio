import { useState } from 'react';

const scripts = [
  { id: 'cta', label: 'CTA', src: '/experiments/cta-test.js' },
  { id: 'scarcity', label: 'Scarcity', src: '/experiments/scarcity-test.js' },
  { id: 'shipping', label: 'Free Shipping', src: '/experiments/free-shipping-banner.js' },
  { id: 'social', label: 'Social Proof', src: '/experiments/social-proof-badge.js' },
  { id: 'price', label: 'Price Highlight', src: '/experiments/price-highlight-experiment.js' }
];

const appendScript = (src: string) => {
  if (typeof document === 'undefined') return;

  const script = document.createElement('script');
  script.src = `${src}?t=${Date.now()}`;
  script.async = true;
  document.body.appendChild(script);
};

const ExperimentPanel = () => {
  const [open, setOpen] = useState(false);

  const runAll = () => {
    appendScript('/experiments/all-experiments.js');
  };

  const resetPage = () => {
    window.location.reload();
  };

  return (
    <div className="fixed bottom-4 right-4 z-50 w-[320px] max-w-[calc(100vw-2rem)]">
      <div className="overflow-hidden rounded-2xl border border-slate-300 bg-white shadow-lg">
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="flex w-full items-center justify-between bg-slate-900 px-4 py-3 text-left text-sm font-semibold text-white"
        >
          <span>CRO Experiment Panel</span>
          <span>{open ? 'Hide' : 'Show'}</span>
        </button>

        {open ? (
          <div className="space-y-3 p-4">
            <div className="grid grid-cols-2 gap-2">
              {scripts.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => appendScript(item.src)}
                  className="rounded-lg border border-slate-300 px-3 py-2 text-xs font-medium text-slate-800 hover:bg-slate-50"
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={runAll}
                className="rounded-lg bg-brand-600 px-3 py-2 text-xs font-semibold text-white hover:bg-brand-500"
              >
                Apply All
              </button>
              <button
                type="button"
                onClick={resetPage}
                className="rounded-lg bg-slate-200 px-3 py-2 text-xs font-semibold text-slate-900 hover:bg-slate-300"
              >
                Reset Page
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default ExperimentPanel;
