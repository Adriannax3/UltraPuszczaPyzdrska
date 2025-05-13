import React from 'react';
import { Row, Col, Typography, theme, Grid, Collapse } from 'antd';
const { Title } = Typography;
const { useToken } = theme;
const { useBreakpoint } = Grid;
const { Panel } = Collapse;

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
          style={{ backgroundColor: token.colorBgBase, borderRadius: 12, padding: 20  }}
        >
          <Title level={2} style={{ textAlign: 'center', marginBottom: '2rem'}}>
            Najczęściej zadawane pytania
          </Title>

          <Collapse
            accordion
            style={{
              background: token.colorBgContainer,
              borderRadius: 8,
            }}
          >
            {faqData.map((item, index) => (
              <Panel
                header={
                  <span
                    style={{
                      fontWeight: '600',
                      fontSize: '16px',
                      textAlign: 'left',
                      display: 'block',
                    }}
                  >
                    {item.question}
                  </span>
                }
                key={index}
              >
                <p
                  style={{
                    fontSize: '15px',
                    lineHeight: 1.7,
                    color: token.colorTextSecondary,
                    margin: 0,
                    textAlign: 'left',
                  }}
                >
                  {item.answer}
                </p>
              </Panel>
            ))}
          </Collapse>
        </Col>
      </Row>
    </section>
  );
};

export default FAQ;
