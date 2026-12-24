import { useEffect, useState } from 'react';

/** Returns the id of the section being read, or null above the first one. */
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
    sections.forEach((section) => observer.observe(document.getElementById(section.id)));
    return () => observer.disconnect();
  }, [sections]);

  return activeSectionId;
}
