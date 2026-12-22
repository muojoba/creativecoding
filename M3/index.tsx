@import "tailwindcss";

:root {
  /* M3 Expressive Color Tokens (Vibrant Indigo/Violet Seed) */
  --md-sys-color-primary: #4f46e5;
  --md-sys-color-on-primary: #ffffff;
  --md-sys-color-primary-container: #e0e7ff;
  --md-sys-color-on-primary-container: #1e1b4b;
  
  --md-sys-color-secondary-container: #f3e8ff;
  --md-sys-color-on-secondary-container: #3b0764;
  
  --md-sys-color-tertiary: #ec4899;
  --md-sys-color-tertiary-container: #fce7f3;
  --md-sys-color-on-tertiary-container: #831843;

  --md-sys-color-surface: #fdfcff;
  --md-sys-color-surface-container-low: #f4f3fa;
  --md-sys-color-surface-container: #eeedf6;
  --md-sys-color-surface-container-high: #e8e7f0;
  --md-sys-color-on-surface: #1b1b1f;
  --md-sys-color-on-surface-variant: #46464f;
  --md-sys-color-outline-variant: #c7c5d0;

  /* Expressive Spring Physics Curve */
  --md-sys-motion-spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --md-sys-motion-standard: cubic-bezier(0.2, 0.0, 0, 1.0);
}

body {
  background-color: var(--md-sys-color-surface);
  color: var(--md-sys-color-on-surface);
  font-family: 'Inter', system-ui, -apple-system, sans-serif;
  margin: 0;
  -webkit-font-smoothing: antialiased;
}

/* Expressive Tactile Button Bounce */
.m3-expressive-btn {
  transition: transform 350ms var(--md-sys-motion-spring),
              border-radius 250ms var(--md-sys-motion-standard),
              background-color 200ms ease;
}

.m3-expressive-btn:hover {
  transform: translateY(-2px) scale(1.02);
}

.m3-expressive-btn:active {
  transform: scale(0.95);
  border-radius: 14px; /* Morphs pill into rounded rectangle on press */
}