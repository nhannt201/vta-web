/**
 * Smoothly scrolls to a specific element on the page
 * @param elementId ID of the element to scroll to
 * @param offset Vertical offset in pixels (positive or negative)
 * @param behavior Scrolling behavior ('smooth' or 'auto')
 */
export const scrollToElement = (
  elementId: string,
  offset: number = 0,
  behavior: ScrollBehavior = 'smooth',
): void => {
  const element = document.getElementById(elementId);

  if (element) {
    const y = element.getBoundingClientRect().top + window.pageYOffset + offset;

    window.scrollTo({
      top: y,
      behavior: behavior,
    });
  }
};

/**
 * Smoothly scrolls to a specific element using a ref
 * @param elementRef React ref of the element to scroll to
 * @param offset Vertical offset in pixels (positive or negative)
 * @param behavior Scrolling behavior ('smooth' or 'auto')
 */
export const scrollToRef = (
  elementRef: React.RefObject<HTMLElement>,
  offset: number = 0,
  behavior: ScrollBehavior = 'smooth',
): void => {
  if (elementRef && elementRef.current) {
    const y =
      elementRef.current.getBoundingClientRect().top +
      window.pageYOffset +
      offset;

    window.scrollTo({
      top: y,
      behavior: behavior,
    });
  }
};

/**
 * Scroll to a specific room with animation
 * @param roomId The ID of the room to scroll to
 * @param offset Vertical offset in pixels (default: -100)
 */
export const scrollToRoom = (roomId: string, offset: number = -100): void => {
  scrollToElement(`room-${roomId}`, offset);
};
