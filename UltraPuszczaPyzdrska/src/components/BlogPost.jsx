import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import fm from 'front-matter';
import ReactMarkdown from 'react-markdown';
import { LuZoomIn, LuFacebook, LuArrowLeft } from 'react-icons/lu';
import { Image } from 'antd';
import { Helmet } from 'react-helmet-async';
import BackButton from './BackButton';

const FB_EVENT = 'https://www.facebook.com/events/1064893433045718';

const postFiles = import.meta.glob('/src/posts/*.md', {
  query: '?url',
  import: 'default',
});

const formatDate = (value) => {
  const date = new Date(value);
  return Number.isNaN(date.getTime())
    ? value
    : new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' }).format(date);
};

const zoomMask = { mask: <LuZoomIn style={{ fontSize: 28 }} aria-label="Powiększ" /> };

// Akapit złożony wyłącznie z obrazków (np. galeria w markdownie) renderujemy jako siatkę.
const isImageOnly = (node) =>
  node?.children?.length > 0 &&
  node.children.every(
    (c) => (c.type === 'element' && c.tagName === 'img') || (c.type === 'text' && !c.value.trim()),
  );

const markdownComponents = {
  p: ({ node, children }) => {
    if (isImageOnly(node)) {
      const count = node.children.filter((c) => c.type === 'element').length;
      return <div className={count > 1 ? 'post-gallery' : 'post-figure'}>{children}</div>;
    }
    return <p>{children}</p>;
  },
  img: ({ src, alt }) => <Image src={src} alt={alt || ''} loading="lazy" preview={zoomMask} />,
  a: ({ node, href, children, ...props }) => {
    const external = /^https?:\/\//.test(href || '');
    return (
      <a href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})} {...props}>
        {children}
      </a>
    );
  },
};

const BlogPost = () => {
  const { slug } = useParams();
  const [content, setContent] = useState('');
  const [meta, setMeta] = useState({});
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    const loadPost = async () => {
      const resolver = postFiles[`/src/posts/${slug}.md`];
      if (!resolver) {
        setNotFound(true);
        return;
      }
      const url = await resolver();
      const text = await (await fetch(url)).text();
      const { attributes, body } = fm(text);
      setMeta(attributes);
      setContent(body);
    };
    loadPost();
  }, [slug]);

  if (notFound) {
    return (
      <section className="section container" style={{ textAlign: 'center' }}>
        <h1 className="display blog-post__title">Nie znaleziono wpisu</h1>
        <Link to="/blog" className="back-link back-link--dark">
          <LuArrowLeft aria-hidden="true" /> Wszystkie wpisy
        </Link>
      </section>
    );
  }

  const cover = meta.img ? (meta.img.startsWith('/') ? meta.img : `/${meta.img}`) : null;

  return (
    <article className="post">
      <Helmet>
        <title>{meta.title ? `${meta.title} | Ultra Puszcza Pyzdrska` : 'Blog | Ultra Puszcza Pyzdrska'}</title>
        <meta
          name="description"
          content={meta.description || 'Biegaj z nami w sercu Wielkopolski! Dowiedz się więcej na blogu Ultra Puszczy Pyzdrskiej.'}
        />
        {meta.img && <meta property="og:image" content={meta.img} />}
      </Helmet>

      <header className={`post-header on-dark${cover ? ' post-header--with-cover' : ''}`}>
        <div className="post-narrow">
          <BackButton />
          {meta.date && <span className="eyebrow post-header__date">{formatDate(meta.date)}</span>}
          <h1 className="display post-header__title">{meta.title}</h1>
          {meta.description && <p className="lead post-header__lead">{meta.description}</p>}
        </div>
      </header>

      {/* Wszystkie zdjęcia wpisu w jednym podglądzie – strzałki przełączają między nimi */}
      <Image.PreviewGroup>
        {cover && (
          <div className="post-cover">
            <Image src={cover} alt={meta.title} preview={zoomMask} />
          </div>
        )}

        <div className="post-body post-narrow">
          <ReactMarkdown components={markdownComponents}>{content}</ReactMarkdown>
        </div>
      </Image.PreviewGroup>

      <aside className="post-narrow post-cta on-dark">
        <span className="eyebrow">III edycja · 31 lipca 2027</span>
        <p className="display post-cta__title">Do zobaczenia na trasie!</p>
        <p className="post-cta__text">
          Start w Pyzdrach, meta w Stawiszynie. Biegniesz ile chcesz – bez opłat i zapisów.
        </p>
        <a className="btn btn-primary" href={FB_EVENT} target="_blank" rel="noopener noreferrer">
          <LuFacebook aria-hidden="true" /> Dołącz do wydarzenia
        </a>
      </aside>
    </article>
  );
};

export default BlogPost;
