
import { useEffect, useState } from 'react';

import './ReadingProgress.css';

function ReadingProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    function updateProgress() {
      const articleElement = document.querySelector(
        '.article-details-main'
      );

      if (!articleElement) {
        setProgress(0);
        return;
      }

      const articleTop =
        articleElement.getBoundingClientRect().top +
        window.scrollY;

      const articleHeight = articleElement.offsetHeight;

      const scrollableHeight = Math.max(
        1,
        articleHeight - window.innerHeight
      );

      const scrolled = window.scrollY - articleTop;

      const nextProgress = Math.min(
        100,
        Math.max(0, (scrolled / scrollableHeight) * 100)
      );

      setProgress(nextProgress);
    }

    updateProgress();

    window.addEventListener('scroll', updateProgress, {
      passive: true,
    });

    window.addEventListener('resize', updateProgress);

    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, []);

  return (
    <div
      className="reading-progress-track"
      role="progressbar"
      aria-label="Article reading progress"
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={Math.round(progress)}
    >
      <div
        className="reading-progress-bar"
        style={{ width: `${progress}%` }}
      />
    </div>
  );
}

export default ReadingProgress;
