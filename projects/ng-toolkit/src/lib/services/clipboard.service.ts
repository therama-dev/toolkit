import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ClipboardHistoryService {
  private history: string[] = [];

  add(text: string) {
    if (text && !this.history.includes(text)) {
      this.history.unshift(text); // add to top
      if (this.history.length > 20) this.history.pop(); // limit history
    }
  }

  getHistory(): string[] {
    return this.history;
  }
}
