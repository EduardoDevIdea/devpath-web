import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { icons } from 'lucide';

type LucideNode = [string, Record<string, string | number>];

@Component({
  selector: 'app-icon',
  template: `<span class="inline-flex items-center justify-center w-full h-full" [innerHTML]="svg()"></span>`,
  styles: [
    `
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
      }
    `,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconComponent {
  private readonly sanitizer = inject(DomSanitizer);

  readonly name = input.required<string>();

  protected readonly svg = computed<SafeHtml>(() => {
    const iconName = this.name();
    const pascalName = iconName
      .split('-')
      .filter(Boolean)
      .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
      .join('');

    const iconMap = icons as unknown as Record<string, LucideNode[]>;
    const icon = iconMap[pascalName] ?? iconMap['Layers'];
    const children = (icon ?? [])
      .map(([tag, attrs]) => {
        const attrsText = Object.entries(attrs)
          .map(([key, value]) => `${key}="${String(value)}"`)
          .join(' ');
        return `<${tag} ${attrsText}></${tag}>`;
      })
      .join('');

    const markup = `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="100%" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${children}</svg>`;
    return this.sanitizer.bypassSecurityTrustHtml(markup);
  });
}
