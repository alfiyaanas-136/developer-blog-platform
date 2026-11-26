
import { Link } from 'react-router-dom';
import { Hash, ArrowUpRight } from 'lucide-react';

import { articles, articleTags } from '../../data/articles';

import './TagCloud.css';

function getTagSizeClass(count, maxCount) {
  const frequency = count / maxCount;

  if (frequency >= 0.75) return 'tag-size-large';
  if (frequency >= 0.4) return 'tag-size-medium';

  return 'tag-size-small';
}

function TagCloud() {
  const tags = articleTags
    .map((tag) => {
      const articleCount = articles.filter((article) =>
        article.tags?.includes(tag)
      ).length;

      return {
        name: tag,
        count: articleCount,
      };
    })
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));

  const maxCount = Math.max(
    ...tags.map((tag) => tag.count),
    1
  );

  return (
    <div className="tag-cloud">
      <div className="tag-cloud-header">
        <div>
          <h3>Explore Popular Tags</h3>
          <p>
            Choose a keyword to discover articles related to that topic.
          </p>
        </div>

        <span className="tag-cloud-total">
          {tags.length} Unique Tags
        </span>
      </div>

      <div className="tag-cloud-list">
        {tags.map((tag) => (
          <Link
            key={tag.name}
            to={`/articles?tag=${encodeURIComponent(tag.name)}`}
            className={`tag-cloud-item ${getTagSizeClass(
              tag.count,
              maxCount
            )}`}
            title={`Explore ${tag.name} articles`}
          >
            <span className="tag-cloud-name">
              <Hash size={15} />
              {tag.name}
            </span>

            <span className="tag-cloud-count">
              {tag.count}
            </span>

            <ArrowUpRight
              size={14}
              className="tag-cloud-arrow"
            />
          </Link>
        ))}
      </div>
    </div>
  );
}

export default TagCloud;
