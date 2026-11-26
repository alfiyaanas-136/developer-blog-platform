
import { useEffect, useState } from 'react';
import { fetchArticles } from '../services/articleService';

function useArticles() {
  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let isMounted = true;

    async function loadArticles() {
      try {
        const data = await fetchArticles();

        if (isMounted) {
          setArticles(data);
          setError(null);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Something went wrong.');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadArticles();

    return () => {
      isMounted = false;
    };
  }, []);

  return { articles, loading, error };
}

export default useArticles;
