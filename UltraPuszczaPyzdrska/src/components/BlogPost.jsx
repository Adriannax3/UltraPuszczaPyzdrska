import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import fm from 'front-matter';
import ReactMarkdown from 'react-markdown';
import { LuZoomIn } from 'react-icons/lu';
import { Typography, Divider, Image, theme } from 'antd';
import { Helmet } from 'react-helmet-async';
import BackButton from './BackButton';

const { Title, Text, Paragraph } = Typography;

const postFiles = import.meta.glob('/src/posts/*.md', {
  query: '?url',
  import: 'default',
});

const BlogPost = () => {
  const { slug } = useParams();
  const [content, setContent] = useState('');
  const [meta, setMeta] = useState({});
  const [notFound, setNotFound] = useState(false);
  const { token } = theme.useToken();


  useEffect(() => {
    const loadPost = async () => {
      const path = `/src/posts/${slug}.md`;
      const resolver = postFiles[path];

      if (!resolver) {
        setNotFound(true);
        return;
      }

      const url = await resolver();
      const response = await fetch(url);
      const text = await response.text();
      const { attributes, body } = fm(text);

      setMeta(attributes);
      setContent(body);
    };

    loadPost();
  }, [slug]);

  if (notFound) {
    return (
      <div style={{ padding: '4rem', textAlign: 'center' }}>
        <Title level={2}>404 - Nie znaleziono posta</Title>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '3rem 1.5rem' }}>
      <Helmet>
        <title>{meta.title ? `${meta.title} | Ultra Puszcza Pyzdrska` : 'Blog | Ultra Puszcza Pyzdrska'}</title>
        <meta
          name="description"
          content={meta.description || 'Biegaj z nami w sercu Wielkopolski! Dowiedz się więcej na blogu Ultra Puszczy Pyzdrskiej.'}
        />
        {meta.img && <meta property="og:image" content={meta.img} />}
      </Helmet>

      <BackButton />
      <Title level={2}>{meta.title}</Title>
      <Text type="secondary">{meta.date}</Text>
      <Divider />

      {meta.img && (
        <Image
          src={meta.img?.startsWith('/') ? meta.img : `/${meta.img}`}
          alt={meta.title}
          loading="lazy"
          style={{ borderRadius: 8, margin: '2rem 0' }}
          width="100%"
          preview={{ mask: <LuZoomIn style={{ fontSize: 28 }} aria-label="Powiększ" /> }}
        />
      )}

      <Typography>
        <ReactMarkdown
          components={{
            h1: ({ children }) => <Title level={1}>{children}</Title>,
            h2: ({ children }) => {
              const text = children[0]?.toString();
              return <Title level={2}>{children}</Title>;
            },
            p: ({ children }) => (
              <Paragraph style={{ marginBottom: '1.5rem', lineHeight: 1.75 }}>{children}</Paragraph>
            ),
            img: ({ node, ...props }) => {
              return (
                <Image
                  {...props}
                  loading="lazy"
                  style={{
                    margin: '2rem 0',
                    borderRadius: '8px',
                    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
                  }}
                  alt={props.alt || ''}
                  preview={{ mask: <LuZoomIn style={{ fontSize: 28 }} aria-label="Powiększ" /> }}
                />
              );
            },
            a: ({ node, href, children, ...props }) => {
              const external = /^https?:\/\//.test(href || '');
              return (
                <a
                  href={href}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  {...props}
                >
                  {children}
                </a>
              );
            },
            ul: ({ children }) => (
              <ul style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem', lineHeight: 1.7 }}>{children}</ul>
            ),
            ol: ({ children }) => (
              <ol style={{ paddingLeft: '1.5rem', marginBottom: '1.5rem', lineHeight: 1.7 }}>{children}</ol>
            ),
            li: ({ children }) => <li style={{ marginBottom: '0.5rem' }}>{children}</li>,
            hr: () => (
              <hr
                style={{
                  border: 'none',
                  borderTop: '1px solid #d9d9d9',
                  margin: '2rem 0',
                }}
              />
            ),
          }}
        >
          {content}
        </ReactMarkdown>
      </Typography>
    </div>
  );
};

export default BlogPost;
