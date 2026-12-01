import React from 'react';
import { Card, Typography } from 'antd';

const { Title, Text } = Typography;

const BlogPostMini = ({ title, date, img }) => {
  return (
    <Card
      hoverable
      style={{
        maxWidth: 300,
        height: 350,
        width: '100%',
        borderRadius: 20,
        overflow: 'hidden',
        background: 'var(--paper)',
        padding: 0
      }}
      cover={
        img && (
          <img
            src={img}
            alt={title}
            style={{
              height: 200,
              width: '100%',
              objectFit: 'cover',
              margin: 0
            }}
          />
        )
      }
    >
      <Title level={3} style={{ marginBottom: 6, fontSize: 30 }}>{title}</Title>
      <Text type="secondary">{date}</Text>
    </Card>
  );
};

export default BlogPostMini;
