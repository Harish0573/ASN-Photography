declare module 'page-flip/dist/js/page-flip.module.js' {
  export class PageFlip {
    constructor(node: HTMLElement, options: Record<string, number | string | boolean>);
    on(name: string, handler: () => void): void;
    loadFromHTML(sheets: HTMLElement[]): void;
    update(): void;
    destroy(): void;
    getCurrentPageIndex(): number;
    getOrientation(): 'portrait' | 'landscape';
    turnToPage(index: number): void;
    turnToNextPage(): void;
    turnToPrevPage(): void;
    flipNext(corner: 'top' | 'bottom'): void;
    flipPrev(corner: 'top' | 'bottom'): void;
  }
}
