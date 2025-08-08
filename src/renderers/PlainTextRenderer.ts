import { BaseRenderer } from "./BaseRenderer";

export class PlainTextRenderer extends BaseRenderer {
  renderHeader(level: number, text: string): string {
    const underline = '='.repeat(text.length);
    if (level === 1) {
      return `${text}\n${underline}\n\n`;
    } else {
      return `${text}\n${'-'.repeat(text.length)}\n\n`;
    }
  }

  renderParagraph(text: string): string {
    return `${text}\n\n`;
  }

  renderList(items: string[]): string {
    let result = '';
    for (const item of items) {
      result += `* ${item}\n`;
    }
    return result + '\n';
  }
}