import { BaseRenderer } from "./BaseRenderer";

export class MarkdownRenderer extends BaseRenderer {
  renderHeader(level: number, text: string): string {
    const hashes = '#'.repeat(level);
    return `${hashes} ${text}\n\n`;
  }

  renderParagraph(text: string): string {
    return `${text}\n\n`;
  }

  renderList(items: string[]): string {
    let result = '';
    for (const item of items) {
      result += `- ${item}\n`;
    }
    return result + '\n';
  }
}