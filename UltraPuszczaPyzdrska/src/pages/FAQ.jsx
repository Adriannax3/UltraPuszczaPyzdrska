import React from 'react';
import { Row, Col, Typography, theme, Grid, Collapse } from 'antd';
const { Title } = Typography;
const { useToken } = theme;
const { useBreakpoint } = Grid;

const faqData = [
  {
    question: 'Czy mogę dołączyć tylko na część trasy?',
    answer:
      'Tak! Możesz dołączyć w dowolnym miejscu i czasie – biegniesz ile chcesz i gdzie chcesz.',
  },
  {
    question: 'Czy muszę się wcześniej zapisywać?',
    answer:
      'Nie ma obowiązku zapisów.',
  },
  {
    question: 'Czy bieg jest płatny?',
    answer:
      'Nie. To wydarzenie oddolne i otwarte – bez opłat i formalności.',
  },
  {
    question: 'Czy jest limit uczestników?',
    answer:
      'Nie. Każdy, kto ma ochotę, może dołączyć – niezależnie od poziomu zaawansowania.',
  },
];



const FAQ = () => {
  const screens = useBreakpoint();
  const { token } = useToken();
  const isMobile = !screens.lg;

  const collapseItems = faqData.map((item, index) => ({
  key: index.toString(),
  label: (
    <span
      style={{
        fontWeight: 600,
        fontSize: 16,
        display: 'block',
      }}
    >
      {item.question}
    </span>
  ),
  children: (
    <p
      style={{
        fontSize: 15,
        lineHeight: 1.7,
        color: token.colorTextSecondary,
        margin: 0,
        textAlign: 'left',
      }}
    >
      {item.answer}
    </p>
  ),
}));

  return (
    <section
      style={{
        padding: isMobile ? '4rem 2rem' : '6rem 2rem',
      }}
      id="faq"
    >
      <Row gutter={[32, 32]} align="top" justify="center">
        <Col
          xs={24}
          md={16}
          style={{ backgroundColor: 'var(--paper)', borderRadius: 24, padding: isMobile ? 24 : 48, boxShadow: '0 30px 60px -30px rgba(16, 34, 26, 0.35)' }}
        >
          <span className="eyebrow">FAQ</span>
          <Title level={2} style={{ fontSize: 'clamp(40px, 5vw, 64px)', marginBottom: '2rem' }}>
            Najczęściej zadawane pytania
          </Title>

            <Collapse
              accordion
              ghost
              expandIconPosition="end"
              items={collapseItems}
              className="faq-collapse"
            />
        </Col>
      </Row>
    </section>
  );
};

export default FAQ;
