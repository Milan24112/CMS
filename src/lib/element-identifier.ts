export interface ElementIdentifier {
  key: string;
  selector: string;
  path: string;
  index: number;
}

export class ElementIdentifierService {
  private elementCounter = new Map<string, number>();

  generateStableId(element: HTMLElement, type: 'text' | 'image'): ElementIdentifier {
    // Check if element already has a data-content-key attribute
    const existingKey = element.getAttribute('data-content-key');

    if (existingKey) {
      // Reuse existing key to maintain consistency
      const selector = this.generateSelector(element);
      const path = this.generatePath(element);

      return {
        key: existingKey,
        selector,
        path,
        index: 0,
      };
    }

    // Generate new stable ID
    const selector = this.generateSelector(element);
    const path = this.generatePath(element);
    const key = `${path}-${type}`;

    if (!this.elementCounter.has(key)) {
      this.elementCounter.set(key, 0);
    }

    const index = this.elementCounter.get(key)!;
    this.elementCounter.set(key, index + 1);

    const stableKey = `${type}-${this.hashString(path)}-${index}`;

    return {
      key: stableKey,
      selector,
      path,
      index,
    };
  }

  private generateSelector(element: HTMLElement): string {
    const tag = element.tagName.toLowerCase();
    const classes = Array.from(element.classList)
      .filter(cls => !cls.startsWith('hover:') && !cls.startsWith('focus:'))
      .slice(0, 3)
      .join('.');

    return classes ? `${tag}.${classes}` : tag;
  }

  private generatePath(element: HTMLElement): string {
    const path: string[] = [];
    let current: HTMLElement | null = element;

    while (current && current !== document.body) {
      const tag = current.tagName.toLowerCase();
      const id = current.id;

      if (id) {
        path.unshift(`${tag}#${id}`);
        break;
      }

      const parent = current.parentElement;
      if (parent) {
        const siblings = Array.from(parent.children).filter(
          (child) => child.tagName === current!.tagName
        );
        const index = siblings.indexOf(current);
        path.unshift(`${tag}[${index}]`);
      } else {
        path.unshift(tag);
      }

      current = parent;
    }

    return path.join(' > ');
  }

  private hashString(str: string): string {
    let hash = 0;
    for (let i = 0; i < str.length; i++) {
      const char = str.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    return Math.abs(hash).toString(36).substring(0, 8);
  }

  reset(): void {
    this.elementCounter.clear();
  }

  findElementByKey(key: string): HTMLElement | null {
    return document.querySelector(`[data-content-key="${key}"]`);
  }

  static getInstance(): ElementIdentifierService {
    if (!(window as any).__elementIdentifier) {
      (window as any).__elementIdentifier = new ElementIdentifierService();
    }
    return (window as any).__elementIdentifier;
  }
}
