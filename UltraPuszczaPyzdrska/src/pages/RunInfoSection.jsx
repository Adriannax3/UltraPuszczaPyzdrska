import React from "react";
import { Row, Col, Typography, Button, theme, Grid, Card } from "antd";
import { useInView } from "react-intersection-observer";
import "animate.css";
import { FacebookFilled, QuestionCircleFilled } from "@ant-design/icons";
import calendar from "/calendar-2026.png";
import { Link } from "react-router-dom";

const { Title, Paragraph } = Typography;
const { useToken } = theme;
const { useBreakpoint } = Grid;

const RunInfoSection = () => {
  const { token } = useToken();
  const screens = useBreakpoint();
  const isMobile = !screens.lg;

  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section
      style={{
        padding: isMobile ? "4rem 1rem" : "6rem 2rem",
      }}
      id="informacje-o-biegu"
    >
      <Row gutter={[32, 32]} align="middle" justify="center">
        <Col
          xs={24}
          ref={ref}
          className={
            inView
              ? "animate__animated animate__fadeInLeft--short"
              : "display_none"
          }
        >
          <div
            style={{
              maxWidth: 1400,
              margin: "0 auto",
              padding: isMobile ? "2rem" : "4rem 2rem",
              background: "#F0F9F4",
              borderRadius: "16px",
              backdropFilter: "blur(8px)",
              WebkitBackdropFilter: "blur(8px)",
              color: token.colorTextBase,
            }}
          >
            <Row gutter={[16, 16]} align="middle" justify="center">
              <Col xs={24} md={12} style={{ textAlign: "center" }}>
                <Title level={4} style={{ marginBottom: "1rem" }}>
                  📅 ZAREZERWUJ DATĘ!
                </Title>
                <img
                  src={calendar}
                  alt="Kalendarz Ultra Puszcza Pyzdrska"
                  style={{
                    width: "100%",
                    maxWidth: "320px",
                    borderRadius: "16px",
                  }}
                />
              </Col>

              <Col
                xs={24}
                md={12}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  textAlign: "center",
                }}
              >
                <Title level={isMobile ? 4 : 1}>
                  🔥 Epicki bieg – 125 km <br /> przez Puszczę Pyzdrską
                </Title>

                <Paragraph
                  style={{
                    fontSize: isMobile ? 18 : 20,
                    marginTop: isMobile ? 10 : 30,
                    lineHeight: 1.8,
                  }}
                >
                  W sierpniu 2026 ruszam w samotną ultra-przygodę przez wydmy,
                  lasy i polany zwane „Wielkopolskimi Bieszczadami”.
                </Paragraph>

                <Paragraph
                  style={{ fontSize: isMobile ? 18 : 20, lineHeight: 1.8 }}
                >
                  <strong>Dołącz do mnie na własnych zasadach!</strong> <br />
                  Biegniesz ile chcesz, gdzie chcesz. 1 km, 10 km, a może ultra?{" "}
                  <br />
                  Każdy krok to <strong>Twoja</strong> historia! 💪
                </Paragraph>

                <ul
                  style={{
                    listStyle: "none",
                    paddingLeft: 0,
                    fontSize: 18,
                    marginTop: "1rem",
                    marginBottom: 0,
                  }}
                >
                  <li
                    style={{
                      marginBottom: "0.75rem",
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ marginRight: "0.75rem" }}>🌳</span>
                    <span>Poczujesz puls natury – las, wiatr, wolność.</span>
                  </li>
                  <li
                    style={{
                      marginBottom: "0.75rem",
                      display: "flex",
                      justifyContent: "center",
                    }}
                  >
                    <span style={{ marginRight: "0.75rem" }}>🤝</span>
                    <span>Dołączysz do biegowej paczki, która żyje pasją!</span>
                  </li>
                  <li style={{ display: "flex", justifyContent: "center" }}>
                    <span style={{ marginRight: "0.75rem" }}>⚡</span>
                    <span>
                      Złapiesz sierpniowy flow i przekroczysz swoje granice!
                    </span>
                  </li>
                </ul>

                <div
                  style={{
                    marginTop: 24,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 16,
                  }}
                >
                  <a
                    href="https://fb.me/e/9oitBbs7D"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      type="primary"
                      size="large"
                      icon={<FacebookFilled />}
                      style={{
                        backgroundColor: token.colorPrimary,
                        borderColor: token.colorPrimary,
                        width: "100%",
                        maxWidth: 350,
                        fontSize: isMobile ? 15 : 20,
                      }}
                    >
                      Dołącz do wydarzenia
                    </Button>
                  </a>

                  <Link to="/#faq">
                    <Button
                      type="primary"
                      size="large"
                      icon={<QuestionCircleFilled />}
                      style={{
                        backgroundColor: token.colorPrimary,
                        borderColor: token.colorPrimary,
                        width: "100%",
                        maxWidth: 350,
                        fontSize: isMobile ? 15 : 20,
                      }}
                    >
                      Najczęściej zadawane pytania
                    </Button>
                  </Link>
                </div>
              </Col>
            </Row>
          </div>

          <Row
            justify="center"
            style={{ marginTop: isMobile ? "2rem" : "3rem" }}
          >
            <Col xs={24}>
              <div style={{ maxWidth: 1400, margin: "0 auto" }}>
                <Card
                  style={{
                    background: "#F0F9F4",
                    borderRadius: "16px",
                    textAlign: "center",
                    boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
                    padding: isMobile ? "1.5rem" : "2.5rem",
                  }}
                >
                  <Title level={4} style={{ marginBottom: "0.5rem" }}>
                    🏁 I etap za nami!
                  </Title>

                  <Paragraph style={{ fontSize: 18, lineHeight: 1.7 }}>
                    Pierwszy etap biegu już się <strong>odbył</strong> – emocje,
                    piach, las i kilometry zapisane w nogach oraz sercach
                    uczestników.
                  </Paragraph>

                  <Paragraph style={{ fontSize: 18, lineHeight: 1.7 }}>
                    📸 Zobacz relację zdjęciową:
                    <br />
                    <a href="/blog/i-edycja-biegu" style={{ fontWeight: 600 }}>
                      👉 Przejdź do galerii
                    </a>
                  </Paragraph>

                  <Paragraph
                    style={{ fontSize: 18, lineHeight: 1.7, marginTop: "1rem" }}
                  >
                    🔥 To nie koniec!
                    <br />
                    <strong>II edycja już się szykuje</strong> – jeszcze więcej
                    kilometrów, jeszcze więcej przygody.
                  </Paragraph>
                  <a
                    href="https://fb.me/e/9oitBbs7D"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button
                      type="primary"
                      size="large"
                      icon={<FacebookFilled />}
                      style={{
                        backgroundColor: token.colorPrimary,
                        borderColor: token.colorPrimary,
                        width: "100%",
                        maxWidth: 350,
                        fontSize: isMobile ? 15 : 20,
                      }}
                    >
                      Dołącz do wydarzenia
                    </Button>
                  </a>
                </Card>
              </div>
            </Col>
          </Row>

          {/* Strzałka – easter egg */}
          <div
            title="Scrolluj dalej 👀"
            style={{
              marginTop: "3rem",
              textAlign: "center",
              fontSize: 22,
              opacity: 0.4,
            }}
          >
            ↓
          </div>
        </Col>
      </Row>
    </section>
  );
};

export default RunInfoSection;
