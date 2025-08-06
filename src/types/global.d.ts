/// <reference lib="dom" />
/// <reference lib="dom.iterable" />
/// <reference lib="es2015" />

declare global {
  // Ensure global objects are recognized
  const window: Window & typeof globalThis;
  function requestAnimationFrame(callback: FrameRequestCallback): number;
  function cancelAnimationFrame(handle: number): void;
  
  // Window extensions
  interface Window {
    triggerUXFocusChain?: () => void;
    // Ensure these standard methods are recognized
    requestAnimationFrame(callback: FrameRequestCallback): number;
    cancelAnimationFrame(handle: number): void;
    innerWidth: number;
    innerHeight: number;
    addEventListener(type: string, listener: EventListener, options?: boolean | AddEventListenerOptions): void;
    removeEventListener(type: string, listener: EventListener, options?: boolean | EventListenerOptions): void;
    matchMedia(query: string): MediaQueryList;
    pageXOffset: number;
    pageYOffset: number;
    location: Location;
  }
  
  // Ensure document is recognized
  const document: Document;
  
  interface Document {
    documentElement: HTMLElement;
    getElementById(elementId: string): HTMLElement | null;
    activeElement: Element | null;
    visibilityState: DocumentVisibilityState;
    querySelector<K extends keyof HTMLElementTagNameMap>(selectors: K): HTMLElementTagNameMap[K] | null;
    querySelector<K extends keyof SVGElementTagNameMap>(selectors: K): SVGElementTagNameMap[K] | null;
    querySelector<E extends Element = Element>(selectors: string): E | null;
    body: HTMLElement;
    createElement<K extends keyof HTMLElementTagNameMap>(tagName: K, options?: ElementCreationOptions): HTMLElementTagNameMap[K];
    createElement(tagName: string, options?: ElementCreationOptions): HTMLElement;
  }
  
  type DocumentVisibilityState = "hidden" | "visible";
  
  interface HTMLElement {
    getBoundingClientRect(): DOMRect;
    closest(selectors: string): Element | null;
    hasAttribute(name: string): boolean;
    tagName: string;
    offsetHeight: number;
    querySelector(selectors: string): HTMLElement | null;
    setAttribute(name: string, value: string): void;
    focus(): void;
    blur(): void;
    classList: DOMTokenList;
    scrollIntoView(options?: boolean | ScrollIntoViewOptions): void;
    addEventListener(type: string, listener: EventListener, options?: boolean | AddEventListenerOptions): void;
    removeEventListener(type: string, listener: EventListener, options?: boolean | EventListenerOptions): void;
    remove(): void;
    textContent: string | null;
  }
  
  interface HTMLDivElement {
    getBoundingClientRect(): DOMRect;
    textContent: string | null;
  }
  
  interface Element {
    getBoundingClientRect(): DOMRect;
    querySelectorAll<K extends keyof HTMLElementTagNameMap>(selectors: K): NodeListOf<HTMLElementTagNameMap[K]>;
    querySelectorAll<K extends keyof SVGElementTagNameMap>(selectors: K): NodeListOf<SVGElementTagNameMap[K]>;
    querySelectorAll<E extends Element = Element>(selectors: string): NodeListOf<E>;
    classList: DOMTokenList;
    textContent: string | null;
  }
  
  // Ensure NodeListOf has forEach
  interface NodeListOf<TNode = Node> extends NodeList {
    forEach(callbackfn: (value: TNode, index: number, listObj: NodeListOf<TNode>) => void, thisArg?: any): void;
  }
  
  interface DOMRect {
    top: number;
    left: number;
    right: number;
    bottom: number;
    width: number;
    height: number;
  }
  
  interface DOMTokenList {
    add(...tokens: string[]): void;
    remove(...tokens: string[]): void;
  }
  
  interface KeyboardEvent {
    key: string;
  }
  
  // SVG Animation types
  interface SVGAnimationElement extends SVGElement {
    beginElement(): void;
  }
  
  // HTMLObjectElement extensions
  interface HTMLObjectElement {
    contentDocument: Document | null;
    data: string;
    addEventListener(type: string, listener: EventListener, options?: boolean | AddEventListenerOptions): void;
    removeEventListener(type: string, listener: EventListener, options?: boolean | EventListenerOptions): void;
  }
  
  // IntersectionObserver types
  interface IntersectionObserverEntry {
    isIntersecting: boolean;
    target: Element;
  }
  
  interface IntersectionObserver {
    observe(target: Element): void;
    unobserve(target: Element): void;
  }
  
  interface IntersectionObserverInit {
    threshold?: number | number[];
    rootMargin?: string;
  }
  
  const IntersectionObserver: {
    new (callback: (entries: IntersectionObserverEntry[]) => void, options?: IntersectionObserverInit): IntersectionObserver;
  };
  
  // MediaQueryList types
  interface MediaQueryListEvent extends Event {
    matches: boolean;
  }
  
  interface MediaQueryList {
    matches: boolean;
    addEventListener(type: string, listener: (event: MediaQueryListEvent) => void): void;
    removeEventListener(type: string, listener: (event: MediaQueryListEvent) => void): void;
  }
  
  // Animation frame callbacks
  interface FrameRequestCallback {
    (time: number): void;
  }
  
  // Event listener options
  interface AddEventListenerOptions extends EventListenerOptions {
    passive?: boolean;
    once?: boolean;
    capture?: boolean;
  }
  
  interface EventListenerOptions {
    capture?: boolean;
  }
  
  interface ScrollIntoViewOptions {
    behavior?: 'auto' | 'smooth';
    block?: 'start' | 'center' | 'end' | 'nearest';
    inline?: 'start' | 'center' | 'end' | 'nearest';
  }
}

export {};