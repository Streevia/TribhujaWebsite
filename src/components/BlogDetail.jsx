
import React, { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import Picture, { withWebp } from './Picture';

import { posts } from '../data/blogPosts';
import { setPageMeta } from '../utils/seo';

const detailStyles = `
.detail-page {
  min-height: 100vh;
  background: #080806;
  color: #EDE6DA;
  font-family: 'DM Sans', sans-serif;
}

.detail-container {
  width: min(1180px, calc(100% - 56px));
  margin: 0 auto;
}

.detail-hero {
  padding: 160px 0 72px;
  background: linear-gradient(145deg, #080806 15%, #15100c 100%);
  border-bottom: 1px solid rgba(184, 115, 51, .12);
}

.detail-back {
  display: inline-block;
  margin-bottom: 58px;
  color: rgba(237, 230, 218, .5);
  text-decoration: none;
  font-size: .7rem;
  letter-spacing: .15em;
  text-transform: uppercase;
}

.detail-back:hover,
.detail-bottom-link:hover {
  color: #E0A66F;
}

.detail-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 24px;
  color: #B87333;
  font-size: .68rem;
  letter-spacing: .15em;
  text-transform: uppercase;
  margin-bottom: 24px;
}

.detail-hero h1 {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: clamp(3rem, 6.4vw, 6.8rem);
  line-height: .96;
  max-width: 1060px;
  margin: 0 0 30px;
}

.detail-intro {
  max-width: 760px;
  color: rgba(237, 230, 218, .7);
  font-size: 1.05rem;
  line-height: 1.9;
  margin: 0;
}

.detail-image-wrap {
  padding: 54px 0 0;
}

.detail-image {
  height: min(62vw, 650px);
  min-height: 380px;
  overflow: hidden;
  background: #111;
  border: 1px solid rgba(184, 115, 51, .15);
}

.detail-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: .9;
  display: block;
}

.detail-article {
  padding: 82px 0 110px;
}

.detail-copy {
  width: min(760px, calc(100% - 40px));
  margin: 0 auto;
}

.detail-toc {
  margin: 0 0 64px;
  padding: 30px;
  border: 1px solid rgba(184, 115, 51, .25);
  background: rgba(255, 255, 255, .02);
}

.detail-toc h2 {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 400;
  font-size: 2rem;
  margin: 0 0 20px;
}

.detail-toc ol {
  padding-left: 22px;
  margin: 0;
}

.detail-toc li {
  padding: 7px 0;
  color: #B87333;
}

.detail-toc a {
  color: rgba(237, 230, 218, .75);
  text-decoration: none;
  font-size: .9rem;
  line-height: 1.7;
}

.detail-toc a:hover {
  color: #B87333;
}

.detail-copy section.detail-content-section {
  margin-bottom: 52px;
  scroll-margin-top: 110px;
}

.detail-copy h2 {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 400;
  font-size: clamp(2rem, 4vw, 3.3rem);
  line-height: 1.05;
  margin: 0 0 20px;
}

.detail-copy p {
  font-size: 1rem;
  line-height: 1.95;
  color: rgba(237, 230, 218, .72);
  margin: 0;
  white-space: pre-line;
}

.detail-copy p + p,
.detail-copy p + .detail-list,
.detail-copy .detail-list + p {
  margin-top: 1.4em;
}

.detail-lead {
  margin: 0 0 56px;
}

.detail-copy strong {
  color: #EDE6DA;
  font-weight: 600;
}

.detail-copy a.detail-inline-link {
  color: #E0A66F;
  text-decoration: underline;
  text-underline-offset: 3px;
}

.detail-copy a.detail-inline-link:hover {
  color: #B87333;
}

.detail-list {
  margin: 0;
  padding-left: 22px;
  font-size: 1rem;
  line-height: 1.85;
  color: rgba(237, 230, 218, .72);
}

.detail-list li {
  padding: 5px 0;
}

.detail-list li::marker {
  color: #B87333;
}

.detail-cta {
  margin: 80px 0 48px;
  padding: 46px 0;
  border-top: 1px solid rgba(184, 115, 51, .2);
  border-bottom: 1px solid rgba(184, 115, 51, .2);
}

.detail-kicker {
  display: block;
  color: #B87333;
  font-size: .66rem;
  letter-spacing: .24em;
  text-transform: uppercase;
  margin-bottom: 16px;
}

.detail-primary-btn {
  display: inline-flex;
  min-height: 50px;
  padding: 0 28px;
  align-items: center;
  justify-content: center;
  background: #B87333;
  border: 1px solid #B87333;
  color: #080806;
  text-decoration: none;
  font-size: .66rem;
  font-weight: 700;
  letter-spacing: .18em;
  text-transform: uppercase;
  transition: .3s;
}

.detail-primary-btn:hover {
  background: transparent;
  color: #B87333;
}

.detail-bottom-link {
  color: #B87333;
  text-decoration: none;
  font-size: .68rem;
  letter-spacing: .14em;
  text-transform: uppercase;
}

.not-found {
  min-height: 80vh;
  display: flex;
  align-items: center;
  padding: 160px 0 80px;
}

.not-found h1 {
  font-family: 'Cormorant Garamond', serif;
  font-weight: 300;
  font-size: clamp(3rem, 7vw, 6rem);
  margin: 0 0 30px;
}

@media (max-width: 640px) {
  .detail-container {
    width: calc(100% - 36px);
  }

  .detail-hero {
    padding: 130px 0 56px;
  }

  .detail-back {
    margin-bottom: 42px;
  }

  .detail-meta {
    gap: 14px;
  }

  .detail-image-wrap {
    padding-top: 28px;
  }

  .detail-image {
    height: 58vw;
    min-height: 250px;
  }

  .detail-article {
    padding: 60px 0 80px;
  }

  .detail-copy {
    width: 100%;
  }

  .detail-copy section.detail-content-section {
    margin-bottom: 42px;
  }

  .detail-toc {
    padding: 22px;
    margin-bottom: 45px;
  }

  .detail-cta {
    margin-top: 60px;
  }
}
`;

// Post text is plain strings in src/data/blogPosts.js. Supported markup:
//   blank line        -> new paragraph
//   **bold**          -> <strong>
//   [label](url)      -> link (tribhujalife.com links stay inside the app)
//   lines "• ..."     -> bulleted list
//   lines "1. ..."    -> numbered list
// A post may also have `intro` text, shown above the table of contents.
const SITE_HOST_RE = /^https?:\/\/(www\.)?tribhujalife\.com/i;
const INLINE_RE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g;

const renderInline = (text, keyPrefix) => {
  const out = [];
  let last = 0;
  let match;
  let i = 0;
  INLINE_RE.lastIndex = 0;
  while ((match = INLINE_RE.exec(text))) {
    if (match.index > last) out.push(text.slice(last, match.index));
    const key = `${keyPrefix}-${i++}`;
    if (match[1]) {
      const href = match[2];
      if (SITE_HOST_RE.test(href)) {
        const path = href.replace(SITE_HOST_RE, '') || '/';
        out.push(<Link key={key} to={path} className="detail-inline-link">{match[1]}</Link>);
      } else {
        out.push(
          <a key={key} href={href} className="detail-inline-link" target="_blank" rel="noopener noreferrer">
            {match[1]}
          </a>
        );
      }
    } else {
      out.push(<strong key={key}>{match[3]}</strong>);
    }
    last = INLINE_RE.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
};

const BULLET_RE = /^[•*-]\s+/;
const NUMBER_RE = /^\d+\.\s+/;

const renderText = (text, keyPrefix) =>
  text.split(/\n\s*\n/).map((block, b) => {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    const key = `${keyPrefix}-${b}`;
    if (lines.length && lines.every((l) => BULLET_RE.test(l))) {
      return (
        <ul key={key} className="detail-list">
          {lines.map((l, j) => <li key={j}>{renderInline(l.replace(BULLET_RE, ''), `${key}-${j}`)}</li>)}
        </ul>
      );
    }
    if (lines.length && lines.every((l) => NUMBER_RE.test(l))) {
      return (
        <ol key={key} className="detail-list">
          {lines.map((l, j) => <li key={j}>{renderInline(l.replace(NUMBER_RE, ''), `${key}-${j}`)}</li>)}
        </ol>
      );
    }
    return <p key={key}>{renderInline(block, key)}</p>;
  });

const BlogDetail = () => {
  const { slug } = useParams();
  const post = posts[slug];

  useEffect(() => {
    if (!post) {
      return setPageMeta({
        title: 'Story Not Found | Tribhuja Life',
        path: '/blog',
        robots: 'noindex, follow',
      });
    }

    // Canonical always uses the www host and the post's clean slug,
    // whatever URL variant the visitor arrived on.
    return setPageMeta({
      title: post.metaTitle,
      description: post.metaDescription,
      path: `/blog/${slug}`,
      image: post.image,
      type: 'article',
    });
  }, [post, slug]);


  if (!post) {
    return (
      <div className="detail-page">
        <Navbar />

        <main className="not-found">
          <div className="detail-container">
            <span className="detail-kicker">Tribhuja Journal</span>
            <h1>Story not found.</h1>
            <Link to="/blog" className="detail-primary-btn">
              Back to blog
            </Link>
          </div>
        </main>

        <Footer showCtas={false} />
        <style>{detailStyles}</style>
      </div>
    );
  }

  return (
    <div className="detail-page">
      <Navbar />

      <main>
        <section className="detail-hero">
          <div className="detail-container">
            <Link to="/blog" className="detail-back">
              ← Back to journal
            </Link>

            <div className="detail-meta">
              <span>{post.category}</span>
              <span>{post.date}</span>
            </div>

            <h1>{post.title}</h1>

            <p className="detail-intro">{post.excerpt}</p>
          </div>
        </section>

        <section className="detail-image-wrap">
          <div className="detail-container">
            <div className="detail-image">
              <Picture
                src={post.image}
                mobileSrc={withWebp(post.image)}
                alt={post.title}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                }}
              />
            </div>
          </div>
        </section>

        <article className="detail-article">
          <div className="detail-copy">
            {post.intro && (
              <div className="detail-lead">{renderText(post.intro, 'intro')}</div>
            )}

            <div className="detail-toc" aria-label="Table of contents">
              <h2>Table of Contents</h2>

              <ol>
                {post.sections.map((section, index) => (
                  <li key={section.heading}>
                    <a href={`#blog-section-${index}`}>
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ol>
            </div>

            {post.sections.map((section, index) => (
              <section
                key={section.heading}
                id={`blog-section-${index}`}
                className="detail-content-section"
              >
                <h2>{section.heading}</h2>
                {renderText(section.text, `s${index}`)}
              </section>
            ))}

            <div className="detail-cta">
              <span className="detail-kicker">Explore Tribhuja</span>

              <h2>
                Interested in discovering more about the project?
              </h2>

              <Link to="/contact" className="detail-primary-btn">
                Contact us
              </Link>
            </div>

            <Link to="/blog" className="detail-bottom-link">
              ← Read more stories
            </Link>
          </div>
        </article>
      </main>

      <Footer showCtas={false} />
      <style>{detailStyles}</style>
    </div>
  );
};

export default BlogDetail;
