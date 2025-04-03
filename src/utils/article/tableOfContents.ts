/**
 * Parse article content to extract headings for table of contents
 */
export const extractTableOfContents = (content: string) => {
  const parser = new DOMParser();
  const doc = parser.parseFromString(content, "text/html");
  const headings = Array.from(doc.querySelectorAll("h1, h2, h3, h4, h5, h6"));

  return headings.map((heading, index) => {
    // Generate an ID if one doesn't exist
    if (!heading.id) {
      // Generate an ID based on the heading text (slugify)
      const headingText = heading.textContent || `heading-${index}`;
      heading.id =
        headingText
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "") || `heading-${index}`;
    }

    return {
      id: heading.id,
      text: heading.textContent,
      level: parseInt(heading.tagName.substring(1)),
    };
  });
};

import { TableOfContentsItem } from "@/components/templates/NewsDetailTemplate/types";

interface HeadingData {
  id: string;
  text: string;
  level: number;
}

export function buildTableOfContentsTree(
  headings: HeadingData[]
): TableOfContentsItem[] {
  const result: TableOfContentsItem[] = [];
  const stack: TableOfContentsItem[] = [];

  headings.forEach((heading) => {
    const item: TableOfContentsItem = {
      id: heading.id,
      text: heading.text,
      level: heading.level,
    };

    if (stack.length === 0) {
      // First item
      stack.push(item);
      result.push(item);
      return;
    }

    // Find the appropriate parent for this heading
    while (stack.length > 0 && stack[stack.length - 1].level >= heading.level) {
      stack.pop();
    }

    if (stack.length === 0) {
      // No parent, add to root
      result.push(item);
    } else {
      // Add as child to the current parent
      const parent = stack[stack.length - 1];
      parent.children = parent.children || [];
      parent.children.push(item);
    }

    stack.push(item);
  });

  return result;
}

/**
 * Scroll to heading when TOC item is clicked
 */
export const scrollToHeading = (id: string) => {
  const element = document.getElementById(id);
  if (element) {
    const headerOffset = 100;
    const elementPosition = element.getBoundingClientRect().top;
    const offsetPosition = elementPosition + window.scrollY - headerOffset;

    window.scrollTo({
      top: offsetPosition,
      behavior: "smooth",
    });
  }
};

/**
 * Setup intersection observer to track active heading while scrolling
 * and update URL hash
 */
export const setupHeadingObserver = (
  headingElements: Element[],
  setActiveHeading: (id: string | null) => void
) => {
  // Track the currently visible headings
  let visibleHeadings: { id: string; ratio: number }[] = [];

  const observer = new IntersectionObserver(
    (entries) => {
      // Update our list of visible headings
      entries.forEach((entry) => {
        const id = entry.target.id;

        if (entry.isIntersecting) {
          // Add to visible headings if intersecting
          visibleHeadings.push({
            id,
            ratio: entry.intersectionRatio,
          });
        } else {
          // Remove from visible headings if not intersecting
          visibleHeadings = visibleHeadings.filter((h) => h.id !== id);
        }
      });

      // Find the heading with the highest intersection ratio
      if (visibleHeadings.length > 0) {
        const sortedHeadings = [...visibleHeadings].sort(
          (a, b) => b.ratio - a.ratio
        );
        const topHeading = sortedHeadings[0];

        // Only update if the active heading changed
        setActiveHeading(topHeading.id);

        // Update URL hash without scrolling
        if (window.location.hash !== `#${topHeading.id}`) {
          history.replaceState(null, "", `#${topHeading.id}`);
        }
      }
    },
    {
      rootMargin: "-100px 0px -80% 0px",
      threshold: [0, 0.25, 0.5, 0.75, 1],
    }
  );

  // Observe all headings
  headingElements.forEach((heading) => {
    const element = document.getElementById(heading.id);
    if (element) observer.observe(element);
  });

  return observer;
};
