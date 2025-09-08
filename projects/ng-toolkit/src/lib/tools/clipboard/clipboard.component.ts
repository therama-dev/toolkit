// clipboard.component.ts
import { Component, Input } from '@angular/core';

@Component({
  selector: 'ngt-clipboard',
  template: `<button (click)="copyText()">{{ label }}</button>`,
  standalone: true,
})
export class ClipboardComponent {
  @Input() text = '';
  @Input() label = 'Copy';

  copyText() {
    navigator.clipboard?.writeText(this.text);
    alert(`Copied: ${this.text}`);
  }
}
