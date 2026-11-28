import './shared/controls';
import { defineEditor } from './shared/editor';
import { CARDS } from './registry';

declare const __VERSION__: string;

for (const card of CARDS) {
  if (!customElements.get(card.type)) customElements.define(card.type, card.ctor);
  defineEditor(`${card.type}-editor`, card.editor);
  window.customCards = window.customCards || [];
  if (!window.customCards.some((c) => c.type === card.type)) {
    window.customCards.push({
      type: card.type,
      name: card.name,
      description: card.description,
      preview: true,
      documentationURL: 'https://github.com/kedube/ha-animated-appliances',
    });
  }
}

console.info(
  `%c ANIMATED APPLIANCES %c v${__VERSION__} `,
  'color:#fff;background:#3d8bfd;font-weight:700;border-radius:4px 0 0 4px;padding:2px 4px',
  'color:#3d8bfd;background:#eef4ff;border-radius:0 4px 4px 0;padding:2px 4px',
);
