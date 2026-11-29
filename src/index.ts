import './shared/controls';
import { defineEditor } from './shared/editor';
import { CARDS } from './registry';

declare const __VERSION__: string;

for (const card of CARDS) {
  const existing = customElements.get(card.type);
  if (!existing) customElements.define(card.type, card.ctor);
  else if (existing !== card.ctor) {
    // Another dashboard resource got there first (for door-lock-card, most likely the standalone Door Lock Card).
    console.warn(
      `[animated-appliances] custom:${card.type} is already defined by another dashboard resource, so that one is used. Remove it to use the card from Animated Appliances.`,
    );
  }
  const editorTag = `${card.type}-editor`;
  if (typeof card.editor === 'function') {
    if (!customElements.get(editorTag)) customElements.define(editorTag, card.editor);
  } else {
    defineEditor(editorTag, card.editor);
  }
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
  `%c ANIMATED APPLIANCES %c ${__VERSION__} `,
  'color:#fff;background:#3d8bfd;font-weight:700;border-radius:4px 0 0 4px;padding:2px 4px',
  'color:#3d8bfd;background:#eef4ff;border-radius:0 4px 4px 0;padding:2px 4px',
);
