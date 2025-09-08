import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ClipboardHistoryService } from '../../services/clipboard.service';

@Component({
  selector: 'ngt-clipboard-history',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="clipboard-history">
      <h3>Clipboard History</h3>
      <ul>
        <li *ngFor="let item of history" (click)="paste(item)">
          {{ item }}
        </li>
      </ul>
    </div>
  `,
  styles: [`
    .clipboard-history { border: 1px solid #ccc; padding: 10px; max-width: 300px; }
    ul { list-style: none; padding: 0; }
    li { padding: 5px; cursor: pointer; }
    li:hover { background-color: #f0f0f0; }
  `]
})
export class ClipboardHistoryComponent {
  history: string[] = [];

  constructor(private clipboardService: ClipboardHistoryService) {}

  ngOnInit() {
    this.history = this.clipboardService.getHistory();
  }

  @HostListener('window:keydown', ['$event'])
  handleKeyboard(event: KeyboardEvent) {
    const ctrlOrCmd = event.ctrlKey || event.metaKey;

    // Copy (Ctrl+C / Cmd+C)
    if (ctrlOrCmd && event.key.toLowerCase() === 'c') {
      const selectedText = window.getSelection()?.toString();
      if (selectedText) {
        this.clipboardService.add(selectedText);
        this.history = this.clipboardService.getHistory(); // update local array
      }
    }

    // Paste (Ctrl+V / Cmd+V)
    if (ctrlOrCmd && event.key.toLowerCase() === 'v') {
      const latest = this.clipboardService.getHistory()[0];
      if (latest) {
        this.pasteIntoActiveElement(latest);
      }
    }
  }

  paste(item: string) {
    this.pasteIntoActiveElement(item);
  }

  private pasteIntoActiveElement(text: string) {
    const active = document.activeElement as HTMLInputElement | HTMLTextAreaElement | null;
    if (active && (active.tagName === 'INPUT' || active.tagName === 'TEXTAREA')) {
      const start = (active as HTMLInputElement).selectionStart ?? 0;
      const end = (active as HTMLInputElement).selectionEnd ?? 0;
      const value = (active as HTMLInputElement).value;
      (active as HTMLInputElement).value = value.slice(0, start) + text + value.slice(end);
      (active as HTMLInputElement).selectionStart = (active as HTMLInputElement).selectionEnd = start + text.length;
      active.focus();
    } else {
      // fallback: copy to system clipboard
      navigator.clipboard.writeText(text);
      console.log(`Pasted: ${text}`);
    }
  }
}
