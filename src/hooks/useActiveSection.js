import { useEffect, useState } from 'react';

/** Returns the id of the section being read, or null above the first one. Sections not on this page are skipped. */
export function useActiveSection(sections) {
  const [activeSectionId, setActiveSectionId] = useState(null);

  useEffect(() => {
    // The margins reduce the viewport to a thin line, 30% down the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(({ target, isIntersecting }) => {
          setActiveSectionId((currentId) => {
            if (isIntersecting) return target.id;
            return currentId === target.id ? null : currentId;
          });
        });
      },
      { rootMargin: '-30% 0px -69% 0px' },
    );
    sections
      .map((section) => document.getElementById(section.id))
      .filter(Boolean)
      .forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [sections]);

  return activeSectionId;
}
