export const TOAST_LAYER_ID = 'toast-layer';

// The most recently opened top layer element is painted above the others
export function raiseToastLayer(): void {
  const layer = document.getElementById(TOAST_LAYER_ID);
  if (!layer?.showPopover) return;

  if (layer.matches(':popover-open')) layer.hidePopover();
  layer.showPopover();
}
