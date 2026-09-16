/**
 * Telemetry, Core Web Vitals & Error Boundary (TypeScript)
 * Real-time monitoring for LCP, CLS, INP and global error handling
 */

export interface TelemetryMetrics {
  lcp: number | null;
  cls: number;
  inp: number | null;
}

export class TelemetryObserver {
  public metrics: TelemetryMetrics;

  constructor() {
    this.metrics = {
      lcp: null,
      cls: 0,
      inp: null
    };
  }

  init(): void {
    this.observeLCP();
    this.observeCLS();
    this.observeINP();
    this.initErrorBoundary();
  }

  observeLCP(): void {
    if (typeof window === 'undefined' || !('PerformanceObserver' in window)) return;
    try {
      const lcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const lastEntry = entries[entries.length - 1];
        if (lastEntry) {
          this.metrics.lcp = Math.round(lastEntry.startTime);
          window.dispatchEvent(new CustomEvent('cwv-metric', {
            detail: { metric: 'LCP', value: this.metrics.lcp, target: '< 1800ms' }
          }));
        }
      });
      lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch {
      // LCP observation not supported in this environment
    }
  }

  observeCLS(): void {
    if (typeof window === 'undefined' || !('PerformanceObserver' in window)) return;
    try {
      const clsObserver = new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries() as any[]) {
          if (!entry.hadRecentInput) {
            this.metrics.cls += entry.value;
          }
        }
        window.dispatchEvent(new CustomEvent('cwv-metric', {
          detail: { metric: 'CLS', value: Number(this.metrics.cls.toFixed(3)), target: '0.00' }
        }));
      });
      clsObserver.observe({ type: 'layout-shift', buffered: true });
    } catch {
      // CLS observation not supported in this environment
    }
  }

  observeINP(): void {
    if (typeof window === 'undefined' || !('PerformanceObserver' in window)) return;
    try {
      const inpObserver = new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries() as any[]) {
          this.metrics.inp = Math.round(entry.duration);
          window.dispatchEvent(new CustomEvent('cwv-metric', {
            detail: { metric: 'INP', value: this.metrics.inp, target: '< 100ms' }
          }));
        }
      });
      inpObserver.observe({ type: 'first-input', buffered: true });
    } catch {
      // INP observation not supported in this environment
    }
  }

  initErrorBoundary(): void {
    if (typeof window === 'undefined') return;
    window.addEventListener('error', (event) => {
      console.error('[Levanta Systems Error Boundary]:', event.error || event.message);
    });

    window.addEventListener('unhandledrejection', (event) => {
      console.error('[Levanta Promise Rejection]:', event.reason);
    });
  }

  displayErrorToast(msg: string): void {
    let container = document.getElementById('telemetry-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'telemetry-toast-container';
      container.style.cssText = 'position:fixed; bottom:24px; right:24px; z-index:9999; max-width:380px;';
      document.body.appendChild(container);
    }

    const toast = document.createElement('div');
    toast.className = 'state-banner state-banner-attention';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    toast.innerHTML = `<span>■</span> <span>${msg}</span>`;
    container.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 5000);
  }
}
