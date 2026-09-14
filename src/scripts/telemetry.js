/**
 * Telemetry, Core Web Vitals & Error Boundary (Pillars 3 & 6)
 * Real-time monitoring for LCP, CLS, INP and global error handling
 */

export class TelemetryObserver {
  constructor() {
    this.metrics = {
      lcp: null,
      cls: 0,
      inp: null
    };
  }

  init() {
    this.observeLCP();
    this.observeCLS();
    this.observeINP();
    this.initErrorBoundary();
  }

  observeLCP() {
    if (!('PerformanceObserver' in window)) return;
    try {
      const lcpObserver = new PerformanceObserver((entryList) => {
        const entries = entryList.getEntries();
        const lastEntry = entries[entries.length - 1];
        this.metrics.lcp = Math.round(lastEntry.startTime);
        // Dispatch CWV metric for monitoring
        window.dispatchEvent(new CustomEvent('cwv-metric', {
          detail: { metric: 'LCP', value: this.metrics.lcp, target: '< 1800ms' }
        }));
      });
      lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true });
    } catch (e) {
      console.warn('LCP observation not supported in this environment');
    }
  }

  observeCLS() {
    if (!('PerformanceObserver' in window)) return;
    try {
      const clsObserver = new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          if (!entry.hadRecentInput) {
            this.metrics.cls += entry.value;
          }
        }
        window.dispatchEvent(new CustomEvent('cwv-metric', {
          detail: { metric: 'CLS', value: Number(this.metrics.cls.toFixed(3)), target: '0.00' }
        }));
      });
      clsObserver.observe({ type: 'layout-shift', buffered: true });
    } catch (e) {
      console.warn('CLS observation not supported in this environment');
    }
  }

  observeINP() {
    if (!('PerformanceObserver' in window)) return;
    try {
      const inpObserver = new PerformanceObserver((entryList) => {
        for (const entry of entryList.getEntries()) {
          this.metrics.inp = Math.round(entry.duration);
          window.dispatchEvent(new CustomEvent('cwv-metric', {
            detail: { metric: 'INP', value: this.metrics.inp, target: '< 100ms' }
          }));
        }
      });
      inpObserver.observe({ type: 'first-input', buffered: true });
    } catch (e) {
      console.warn('INP observation not supported in this environment');
    }
  }

  initErrorBoundary() {
    window.addEventListener('error', (event) => {
      console.error('[Levanta Systems Error Boundary]:', event.error || event.message);
      this.displayErrorToast('System notice: A non-critical runtime anomaly was intercepted and logged.');
    });

    window.addEventListener('unhandledrejection', (event) => {
      console.error('[Levanta Promise Rejection]:', event.reason);
    });
  }

  displayErrorToast(msg) {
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
