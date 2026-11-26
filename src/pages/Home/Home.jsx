
import HeroSection from '../../components/common/HeroSection';
import NewsletterSection from '../../components/common/NewsletterSection';

import FeaturedArticles from '../../components/articles/FeaturedArticles';
import LatestArticles from '../../components/articles/LatestArticles';
import BrowseCategories from '../../components/articles/BrowseCategories';

function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedArticles />
      <LatestArticles />
      <BrowseCategories />
      <NewsletterSection />
    </>
  );
}

export default Home;
