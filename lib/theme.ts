// Shop Weekly design tokens. Values live in app/globals.css (:root); these reference them.
export const PURPLE = 'var(--sw-purple)';
export const PURPLE_2 = 'var(--sw-purple-2)';
export const INK = 'var(--sw-ink)';
export const LIME = 'var(--sw-lime)';
export const LIME_HOVER = 'var(--sw-lime-hover)';
export const RED = 'var(--sw-red)';
export const MUTED = 'var(--sw-muted)';
export const BORDER = 'var(--sw-border)';
export const PAPER = 'var(--sw-paper)';
export const WHITE = 'var(--sw-white)';

export const inputStyle = {
  background: WHITE,
  border: `1px solid ${BORDER}`,
  color: INK,
  width: '100%',
  borderRadius: '12px',
  padding: '12px 16px',
  fontSize: '14px',
} as const;

export const labelStyle = {
  color: MUTED,
  fontSize: '11px',
  fontWeight: 700,
  textTransform: 'uppercase' as const,
  letterSpacing: '0.08em',
};
