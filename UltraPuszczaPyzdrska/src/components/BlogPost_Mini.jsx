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
        borderRadius: 12,
        overflow: 'hidden',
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
      <Title level={4} style={{ marginBottom: 4 }}>{title}</Title>
      <Text type="secondary">{date}</Text>
    </Card>
  );
};

export default BlogPostMini;
