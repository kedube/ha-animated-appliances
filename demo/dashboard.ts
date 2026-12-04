/**
 * What Home Assistant's hui-card sets on every card it puts on a dashboard, here as in a sections
 * view's grid (it sets layout in every view, to undefined in a masonry one). Each replaces any card
 * member of the same name: the X1 Carbon card's layout() method was, so in 1.09 and 1.10 it threw on
 * its first draw and left an empty gap. The demo page, the review page and the smoke test
 * (through window.demo.dashboardProps) set them before a card first draws, as Home Assistant does.
 */
export const DASHBOARD_PROPS = { layout: 'grid', isPanel: false, preview: false, editMode: false } as const;
