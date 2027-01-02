import {
  DecoratorNode,
  type EditorConfig,
  type LexicalNode,
  type NodeKey,
  type SerializedLexicalNode,
} from 'lexical';

interface SerializedImageNode extends SerializedLexicalNode {
  src: string;
  alt: string;
}

export class ImageNode extends DecoratorNode<React.ReactNode> {
  __src: string;
  __alt: string;

  constructor(src: string, alt: string, key?: NodeKey) {
    super(key);
    this.__src = src;
    this.__alt = alt;
  }

  static getType() {
    return 'image';
  }

  static clone(node: ImageNode) {
    return new ImageNode(node.__src, node.__alt, node.__key);
  }

  static importJSON({ src = '', alt = '' }: SerializedLexicalNode & Partial<SerializedImageNode>) {
    return new ImageNode(src, alt);
  }

  exportJSON(): SerializedImageNode {
    return { ...super.exportJSON(), src: this.__src, alt: this.__alt };
  }

  createDOM(config: EditorConfig) {
    const element = document.createElement('div');
    element.className = config.theme.image ?? '';
    return element;
  }

  updateDOM() {
    return false;
  }

  isInline() {
    return false;
  }

  getSource() {
    return this.getLatest().__src;
  }

  getAlt() {
    return this.getLatest().__alt;
  }

  decorate() {
    return <img src={this.__src} alt={this.__alt} className="h-auto max-w-full" />;
  }
}

export function $isImageNode(node: LexicalNode | null | undefined) {
  return node instanceof ImageNode;
}
