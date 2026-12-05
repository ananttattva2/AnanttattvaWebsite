import React, { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Search, X } from 'lucide-react';
import { SiteHeader } from './SiteHeader';
import { SiteFooter } from './SiteFooter';
import { blogPosts, blogCategories, filterBlogPosts } from '../blog-content';
import { useSmoothPageScroll } from './useSmoothPageScroll';
import './blog-page.css';
import './blog-editorial.css';

const imageRoot = '/assets/blog-editorial';
const topics = [
  { image: 'csr', title: 'Sustainability & CSR', text: 'Bring purpose and responsibility into your business priorities.', href: '/csr-advisory' },
  { image: 'epr', title: 'EPR & Waste Management', text: 'Connect material responsibilities with practical recovery planning.', href: '/waste-management-compliance-advisory' },
  { image: 'risk', title: 'Compliance & Risk Management', text: 'Build clarity around your records, processes, and obligations.', href: '/compliance-risk-management-advisory' },
];

function followLocalLink(event, href, navigate) {
  if (!navigate || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  navigate(href);
}

function BlogHero() {
  return (
    <section className="bl-hero bl-editorial-hero" aria-labelledby="bl-title">
      <img className="bl-breeze" src={imageRoot + '/branch.webp'} alt="" width="900" height="450" />
      <h1 id="bl-title">Fresh perspectives.<br /><span>Responsible progress.</span></h1>
    </section>
  );
}

function ArticleLink({ post, featured = false, navigate }) {
  const local = post.href.startsWith('/');

  return (
    <a
      className={featured ? 'bl-featured bl-editorial-feature' : 'bl-article-card'}
      href={post.href}
      target={local ? undefined : '_blank'}
      rel={local ? undefined : 'noopener noreferrer'}
      onClick={local ? event => followLocalLink(event, post.href, navigate) : undefined}
      aria-label={'Read ' + post.title}
    >
      <div className="bl-article-image">
        <img
          src={featured ? imageRoot + '/feature.webp' : post.image}
          alt={featured ? 'Small business owners reviewing sustainable packaging samples' : post.imageAlt}
          width="1000"
          height="667"
          loading={featured ? 'eager' : 'lazy'}
          decoding="async"
        />
        {!featured && <span className="bl-image-arrow"><ArrowUpRight size={19} /></span>}
      </div>
      <div className="bl-article-copy">
        {featured && <span className="bl-eyebrow">Featured article</span>}
        <div className="bl-meta"><span>{post.category}</span><time dateTime={post.date}>{post.displayDate}</time></div>
        {featured ? <h2>{post.title}</h2> : <h3>{post.title}</h3>}
        <p>{post.excerpt}</p>
        <span className="bl-read">Read article <ArrowUpRight size={17} /></span>
      </div>
    </a>
  );
}

export function BlogPage({ navigate, user, onAccount }) {
  useSmoothPageScroll();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All articles');
  const [sort, setSort] = useState('newest');
  const results = filterBlogPosts(query, category, sort);
  const reset = () => {
    setQuery('');
    setCategory('All articles');
    setSort('newest');
  };

  useEffect(() => {
    const previous = document.title;
    document.title = 'Blog & Insights | Ananttattva';
    return () => { document.title = previous; };
  }, []);

  return (
    <div className="blog-page">
      <SiteHeader light user={user} onAccount={onAccount} onNavigate={navigate} currentPath="/blog" />
      <main>
        <BlogHero />
        <div className="bl-shell">
          {!query && category === 'All articles' && (
            <section className="bl-featured-section" aria-label="Featured article">
              <ArticleLink post={blogPosts[0]} featured navigate={navigate} />
            </section>
          )}
          <section className="bl-library" id="articles" aria-labelledby="bl-library-title">
            <div className="bl-library-heading">
              <h2 id="bl-library-title">Explore the blog</h2>
              <div className="bl-search">
                <Search size={17} />
                <input type="search" aria-label="Search blog articles" placeholder="Search insights…" value={query} onChange={event => setQuery(event.target.value)} />
                {query && <button onClick={() => setQuery('')} aria-label="Clear article search"><X size={15} /></button>}
              </div>
            </div>
            <div className="bl-filters" aria-label="Filter articles by category">
              {blogCategories.map(item => (
                <button key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>
                  {item}{item === 'All articles' && <span>{blogPosts.length}</span>}
                </button>
              ))}
            </div>
            <div className="bl-results-bar">
              <span role="status">{results.length} {results.length === 1 ? 'article' : 'articles'}{category !== 'All articles' && ' in ' + category}</span>
              <label>Sort by
                <select aria-label="Sort articles by publication date" value={sort} onChange={event => setSort(event.target.value)}>
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                </select>
              </label>
            </div>
            <div className="bl-article-grid">
              {results.map(post => <ArticleLink key={post.slug} post={post} navigate={navigate} />)}
            </div>
            {results.length === 0 && (
              <div className="bl-empty">
                <Search size={28} />
                <h3>No articles found</h3>
                <p>Try a different topic or clear your filters.</p>
                <button onClick={reset}>Show all articles <ArrowRight size={16} /></button>
              </div>
            )}
            <p className="bl-publication-note">Dates reflect the original publications. External articles open in a new tab.</p>
          </section>
        </div>
        <section className="bl-topics bl-editorial-topics" aria-labelledby="bl-services-title">
          <div className="bl-shell">
            <div className="bl-topic-heading">
              <h2 id="bl-services-title">Explore our advisory services</h2>
            </div>
            <div className="bl-topic-grid">
              {topics.map(({ image, title, text, href }) => (
                <a href={href} key={title} onClick={event => followLocalLink(event, href, navigate)}>
                  <div className="bl-topic-media">
                    <img src={`${imageRoot}/${image}.webp`} alt="" loading="lazy" decoding="async" />
                  </div>
                  <div className="bl-topic-copy">
                    <h3>{title}</h3>
                    <p>{text}</p>
                    <span className="bl-topic-link">Explore service <ArrowUpRight size={17} /></span>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>
        <section className="bl-invitation bl-shell">
          <div>
            <h2>Have a question<br /><span>behind the headline?</span></h2>
          </div>
          <a className="bl-primary" href="/contact-us" onClick={event => followLocalLink(event, '/contact-us', navigate)}>
            Talk to our team <ArrowUpRight size={17} />
          </a>
        </section>
      </main>
      <SiteFooter onNavigate={navigate} showEnquiry={false} />
    </div>
  );
}
