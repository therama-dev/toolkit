import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ClipboardHistoryService {
  private history: string[] = [];

  getHistory() {
    return [...this.history].reverse(); // latest first
  }

  add(text: string) {
    if (text && !this.history.includes(text)) {
      this.history.push(text);
      if (this.history.length > 20) this.history.shift(); // limit history size
    }
  }

  clear() {
    this.history = [];
  }
}
