import React from "react";
import { Row, Col, Typography, Button, theme, Grid, Card } from "antd";
import { useInView } from "react-intersection-observer";
import "animate.css";
import { FacebookFilled, QuestionCircleFilled } from "@ant-design/icons";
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
                <div
                  aria-label="31 lipca 2027"
                  style={{
                    width: "100%",
                    maxWidth: 320,
                    margin: "0 auto",
                    borderRadius: 16,
                    overflow: "hidden",
                    background: "#fff",
                    boxShadow: "0 12px 30px rgba(0,0,0,0.12)",
                  }}
                >
                  <div
                    style={{
                      background: token.colorPrimary,
                      color: "#fff",
                      padding: "0.75rem",
                      fontSize: 22,
                      fontWeight: 700,
                      letterSpacing: 2,
                    }}
                  >
                    LIPIEC 2027
                  </div>
                  <div
                    style={{
                      fontSize: isMobile ? 96 : 128,
                      fontWeight: 800,
                      lineHeight: 1.1,
                      padding: "1rem 0 0",
                      color: token.colorTextBase,
                    }}
                  >
                    31
                  </div>
                  <div
                    style={{
                      fontSize: 20,
                      fontWeight: 600,
                      paddingBottom: "1rem",
                      opacity: 0.7,
                    }}
                  >
                    sobota
                  </div>
                  <div
                    style={{
                      borderTop: "1px solid rgba(0,0,0,0.08)",
                      padding: "0.75rem 1rem",
                      fontSize: 17,
                      lineHeight: 1.7,
                      textAlign: "left",
                    }}
                  >
                    📍 Start: <strong>Pyzdry</strong>
                    <br />
                    🏁 Meta: <strong>Stawiszyn</strong>
                  </div>
                </div>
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
                  🌲 III edycja – bieg <br /> przez Puszczę Pyzdrską
                </Title>

                <Paragraph
                  style={{
                    fontSize: isMobile ? 18 : 20,
                    marginTop: isMobile ? 10 : 30,
                    lineHeight: 1.8,
                  }}
                >
                  Dwa razy okrążyliśmy Puszczę Pyzdrską – i wystarczy. Dookoła
                  już było! Teraz wchodzimy do środka, żeby poznać „Wielkopolskie
                  Bieszczady” od podszewki. Start jak zawsze w Pyzdrach, przez
                  gminę Ceków-Kolonia, aż na metę w Stawiszynie.
                </Paragraph>

                <Paragraph
                  style={{ fontSize: isMobile ? 18 : 20, lineHeight: 1.8 }}
                >
                  <strong>Nie liczy się czas – liczy się, że jesteś.</strong>{" "}
                  <br />
                  Biegniesz ile chcesz, gdzie chcesz. 1 km, 10 km, a może ultra?{" "}
                  <br />
                  Zapisz datę, powiedz znajomym, wyczyść kalendarz. Las już
                  czeka! 💪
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
                      Złapiesz wakacyjny flow i przekroczysz swoje granice!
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
                    href="https://www.facebook.com/events/1064893433045718"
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
                    🏁 Dwie edycje za nami!
                  </Title>

                  <Paragraph style={{ fontSize: 18, lineHeight: 1.7 }}>
                    Dwa razy obiegliśmy Puszczę Pyzdrską dookoła – emocje, piach,
                    las i kilometry zapisane w nogach oraz sercach uczestników.
                  </Paragraph>

                  <Paragraph style={{ fontSize: 18, lineHeight: 1.7 }}>
                    📸 Zobacz relacje zdjęciowe:
                    <br />
                    <a href="/blog/ii-edycja-biegu" style={{ fontWeight: 600 }}>
                      👉 Galeria z II edycji (2026)
                    </a>
                    <br />
                    <a href="/blog/i-edycja-biegu" style={{ fontWeight: 600 }}>
                      👉 Galeria z I edycji (2025)
                    </a>
                  </Paragraph>

                  <Paragraph
                    style={{ fontSize: 18, lineHeight: 1.7, marginTop: "1rem" }}
                  >
                    🔥 To nie koniec!
                    <br />
                    <strong>31 lipca 2027 – III edycja</strong>. Nowa trasa, prosto
                    przez środek Puszczy – z Pyzdr do Stawiszyna.
                  </Paragraph>
                  <a
                    href="https://www.facebook.com/events/1064893433045718"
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
