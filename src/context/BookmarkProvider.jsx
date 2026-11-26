
import { useEffect, useState } from 'react';
import { BookmarkContext } from './BookmarkContext';

const STORAGE_KEY = 'devspace-bookmarks';

function getSavedBookmarks() {
  try {
    const savedBookmarks = localStorage.getItem(STORAGE_KEY);
    return savedBookmarks ? JSON.parse(savedBookmarks) : [];
  } catch (error) {
    console.error('Unable to load bookmarks:', error);
    return [];
  }
}

function getArticleId(article) {
  return article?.slug || article?.id;
}

export function BookmarkProvider({ children }) {
  const [bookmarks, setBookmarks] = useState(getSavedBookmarks);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bookmarks));
    } catch (error) {
      console.error('Unable to save bookmarks:', error);
    }
  }, [bookmarks]);

  function toggleBookmark(article) {
    const articleId = getArticleId(article);

    if (!articleId) {
      console.error('Article must have an id or slug.');
      return;
    }

    setBookmarks((previousBookmarks) => {
      const alreadyBookmarked = previousBookmarks.some(
        (item) => getArticleId(item) === articleId
      );

      if (alreadyBookmarked) {
        return previousBookmarks.filter(
          (item) => getArticleId(item) !== articleId
        );
      }

      return [...previousBookmarks, article];
    });
  }

  function isBookmarked(articleId) {
    return bookmarks.some(
      (item) => getArticleId(item) === articleId
    );
  }

  function removeBookmark(articleId) {
    setBookmarks((previousBookmarks) =>
      previousBookmarks.filter(
        (item) => getArticleId(item) !== articleId
      )
    );
  }

  function clearBookmarks() {
    setBookmarks([]);
  }

  const value = {
    bookmarks,
    toggleBookmark,
    isBookmarked,
    removeBookmark,
    clearBookmarks,
  };

  return (
    <BookmarkContext.Provider value={value}>
      {children}
    </BookmarkContext.Provider>
  );
}
