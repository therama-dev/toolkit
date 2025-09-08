import { Component } from '@angular/core';
import { ClipboardHistoryService } from '../../services/clipboard.service';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'ngt-clipboard-history',
    template: `
    <div class="clipboard-history">
      <h3>Clipboard History</h3>
      <ul>
        @for(item of history; track item) {
          <li (click)="paste(item)">
            {{ item }}
          </li>
        }
        
      </ul>
    </div>
  `,
    standalone: true,
    imports: [CommonModule],
})
export class ClipboardHistoryComponent {
    history: string[] = [];

    constructor(private clipboardService: ClipboardHistoryService) { }

    ngOnInit() {
        this.history = this.clipboardService.getHistory();
    }

    paste(item: string) {
        navigator.clipboard.writeText(item);
        alert(`Pasted: ${item}`);
    }
}
