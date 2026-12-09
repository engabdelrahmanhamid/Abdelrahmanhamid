/**
 * Class names that turn a list into a swipeable row below `sm` (640px) and leave it alone above.
 * The list bleeds to the screen edges and each item is 85% wide, so the next card peeks in as a
 * swipe hint. CSS only: scroll-snap, no JavaScript. Works in RTL (the row starts on the right).
 * Add your own `sm:` layout classes (grid, columns, spacing) next to `list`.
 *
 * `relative` matters: absolutely positioned children (e.g. `sr-only` labels) are otherwise positioned
 * against the page, escape the scroll container's clipping and make the whole page scroll sideways.
 */
export const mobileCarousel = {
  list: "relative -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-5 px-5 pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:overflow-visible sm:px-0 sm:pb-0",
  item: "w-[85%] shrink-0 snap-start sm:w-auto sm:shrink",
};
