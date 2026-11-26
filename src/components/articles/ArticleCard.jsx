
import { Link } from 'react-router-dom';
import { Bookmark, CalendarDays, Clock3, ArrowUpRight } from 'lucide-react';

import { useBookmarks } from '../../context/useBookmarks';
import { formatDate } from '../../utils/dateUtils';
import { getReadingTime } from '../../utils/textUtils';

import './ArticleCard.css';

function ArticleCard({ article }) {
  const { toggleBookmark, isBookmarked } = useBookmarks();

  const bookmarked = isBookmarked(article.slug);

  function handleBookmark() {
    toggleBookmark(article);
  }

  return (
    <article className="article-card">
      <div className="article-card-image-wrapper">
        <Link
          to={`/articles/${article.slug}`}
          className="article-card-image-link"
          aria-label={`Read ${article.title}`}
        >
          <img
            src={article.coverImage}
            alt={article.title}
            className="article-card-image"
            loading="lazy"
          />
        </Link>

        <span className="article-card-category">
          {article.category}
        </span>

        <button
          type="button"
          className={`article-card-bookmark ${
            bookmarked ? 'is-bookmarked' : ''
          }`}
          onClick={handleBookmark}
          aria-label={
            bookmarked
              ? `Remove ${article.title} from bookmarks`
              : `Bookmark ${article.title}`
          }
          title={bookmarked ? 'Remove bookmark' : 'Save article'}
        >
          <Bookmark
            size={19}
            fill={bookmarked ? 'currentColor' : 'none'}
          />
        </button>
      </div>

      <div className="article-card-content">
        <div className="article-card-meta">
          <span>
            <CalendarDays size={14} />
            {formatDate(article.publishedAt)}
          </span>

          <span>
            <Clock3 size={14} />
            {getReadingTime(article.readingTime)}
          </span>
        </div>

        <h3 className="article-card-title">
          <Link to={`/articles/${article.slug}`}>
            {article.title}
          </Link>
        </h3>

        <p className="article-card-excerpt">
          {article.excerpt}
        </p>

        <div className="article-card-tags">
          {article.tags.slice(0, 3).map((tag) => (
            <span key={tag}>{tag}</span>
          ))}
        </div>

        <div className="article-card-footer">
          <div className="article-card-author">
            <img
              src={article.author.avatar}
              alt={article.author.name}
              className="article-card-author-avatar"
              loading="lazy"
            />

            <span>{article.author.name}</span>
          </div>

          <Link
            to={`/articles/${article.slug}`}
            className="article-card-read-link"
          >
            Read Article
            <ArrowUpRight size={16} />
          </Link>
        </div>
      </div>
    </article>
  );
}

export default ArticleCard;
