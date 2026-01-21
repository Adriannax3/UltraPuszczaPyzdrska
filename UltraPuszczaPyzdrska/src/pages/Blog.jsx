import React, { useEffect, useState } from 'react';
import fm from 'front-matter';
import { Link } from 'react-router-dom';
import bg from '/topography.svg';
import { theme, Typography, Grid, Row, Col, Card } from 'antd';
import BlogPostMini from '../components/BlogPost_Mini';
import { Helmet } from 'react-helmet-async';

const posts = import.meta.glob('/src/posts/*.md', {
  query: '?url',
  import: 'default',
});

const { useToken } = theme;
const { Title, Text } = Typography;
const { useBreakpoint } = Grid;

const Blog = () => {
  const { token } = useToken();
  const [articles, setArticles] = useState([]);
  const screens = useBreakpoint();
  const isMobile = !screens.md;

  useEffect(() => {
    const loadPosts = async () => {
      const postPromises = Object.entries(posts).map(async ([path, resolver]) => {
        const url = await resolver();
        const response = await fetch(url);
        const text = await response.text();
        const { attributes } = fm(text);

        return {
          ...attributes,
          slug: attributes.slug || path.split('/').pop().replace('.md', ''),
        };
      });

      const loadedPosts = await Promise.all(postPromises);

      loadedPosts.sort((a, b) => 
        new Date(b.date) - new Date(a.date)
      );

      setArticles(loadedPosts);
    };

    loadPosts();
  }, []);

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      }}
    >
      <Helmet>
        <title>Blog | Ultra Puszcza Pyzdrska</title>
        <meta
          name="description"
          content="Przeglądaj wpisy na blogu Ultra Puszczy Pyzdrskiej – porady treningowe, relacje z trasy, ciekawostki o regionie i wskazówki dla biegaczy trailowych."
        />
        <meta property="og:title" content="Blog | Ultra Puszcza Pyzdrska" />
        <meta property="og:description" content="Zainspiruj się historiami z trasy, dowiedz się jak trenować i poznaj sekrety Puszczy Pyzdrskiej – wszystko na naszym blogu!" />
        <meta property="og:type" content="website" />
      </Helmet>
      <div
      style={{
        width:'100%',
        height: isMobile ? 150 : 300,
        backgroundColor: token.colorPrimary,
        backgroundImage: `url(${bg})`,
        backgroundSize: 'cover',
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
      <Title
        level={isMobile ? 2 : 1}
        style={{
          textAlign: 'center',
          color: token.colorWhite,
          padding: 0,
          margin:0,
        }}
      >
            Blog
      </Title>
      </div>
      <Row gutter={[24, 24]} justify="center" style={{ width: '100%', maxWidth: 1200, gap: 40, paddingTop: 80, paddingBottom: 80 }}>
        {articles.map((post) => (
        <Link to={`/blog/${post.slug}`} key={post.slug} style={{ textDecoration: 'none' }}>
          <BlogPostMini
            title={post.title}
            date={post.date}
            img={post.img}
          />
        </Link>
        ))}
      </Row>
    </section>
  );
};

export default Blog;
