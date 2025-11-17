import { Directive, ElementRef, Input, OnChanges } from '@angular/core';

declare global {
  interface Window {
    JsBarcode?: any;
  }
}

const JSBARCODE_CDN = 'https://cdn.jsdelivr.net/npm/jsbarcode@3.11.6/dist/JsBarcode.all.min.js';
let jsBarcodeLoading: Promise<any> | null = null;

function ensureJsBarcode(): Promise<any> {
  if (window.JsBarcode) return Promise.resolve(window.JsBarcode);
  if (!jsBarcodeLoading) {
    jsBarcodeLoading = new Promise((resolve, reject) => {
      const s = document.createElement('script');
      s.src = JSBARCODE_CDN;
      s.async = true;
      s.onload = () => resolve(window.JsBarcode);
      s.onerror = reject;
      document.head.appendChild(s);
    });
  }
  return jsBarcodeLoading;
}

@Directive({
  selector: '[appBarcode39]',
  standalone: true,
})
export class Barcode39Directive implements OnChanges {
  @Input('appBarcode39') value = '';
  @Input() barcodeOptions: Record<string, any> = {};

  constructor(private host: ElementRef<HTMLElement>) {}

  ngOnChanges(): void {
    void this.render();
  }

  private async render() {
    const el = this.host.nativeElement;
    let svg = el.querySelector('svg') as SVGSVGElement | null;
    if (!svg) {
      svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      el.innerHTML = '';
      el.appendChild(svg);
    }

    try {
      const JsBarcode = await ensureJsBarcode();
      JsBarcode(svg, (this.value || '').toUpperCase(), {
        format: 'CODE39',
        displayValue: true,
        fontSize: 12,
        height: 48,
        margin: 4,
        ...this.barcodeOptions,
      });
    } catch {
      svg.innerHTML = '';
    }
  }
}