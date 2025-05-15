import React from 'react';
import { Row, Col, Typography, theme, Grid } from 'antd';
import { useInView } from 'react-intersection-observer';
import 'animate.css';

const { Title, Paragraph } = Typography;
const { useToken } = theme;
const { useBreakpoint } = Grid;

const Mission = () => {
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
        backgroundColor: token.colorPrimary,
        padding: isMobile ? '4rem 2rem' : '6rem 2rem',
      }}
      id="puszcza-pyzdrska"
    >
      <Row gutter={[32, 32]} align="middle" justify="center">
        <Col
          xs={24}
          md={20}
          ref={ref}
          className={inView ? 'animate__animated animate__fadeInUp--short' : 'display_none'}
        >
          <div style={{ width: '100%', maxWidth: '900px', margin: '0 auto', textAlign: 'center' }}>
            <Title level={isMobile ? 3: 2} style={{ marginBottom: '2rem', color: token.colorTextBase }}>
              Nasz cel
            </Title>

            <Paragraph style={{ fontSize: isMobile ? 16 : 18, color: token.colorTextBase, lineHeight: 1.8, textAlign: 'justify' }}>
              Bieg Ultra Puszcza to coś więcej niż tylko sportowe wyzwanie. Naszą misją jest przywrócenie uwagi
              do wyjątkowego, choć wciąż mało znanego obszaru przyrodniczego, jakim jest Puszcza Pyzdrska.
              To dzikie i zielone serce Wielkopolski, które wciąż skrywa wiele naturalnych tajemnic. Chcemy, by
              mieszkańcy regionu i cała Polska zobaczyli w niej nie tylko tło do aktywności fizycznej, ale przede
              wszystkim miejsce warte ochrony, docenienia i wspólnego odkrywania.
              <br /><br />
              Bieg łączy w sobie pasję do ruchu i potrzebę bycia blisko natury. Puszcza to nie tylko drzewa – to także
              siedlisko dzikich zwierząt, unikatowe krajobrazy, czyste powietrze i spokój, którego coraz mniej.
              Chcemy promować odpowiedzialną turystykę, lokalną tożsamość i ideę życia w rytmie natury.
              <br /><br />
              Poprzez naszą inicjatywę budujemy społeczność, która wierzy, że sport może służyć czemuś większemu:
              budowaniu więzi z miejscem, ludźmi i przyrodą. Chcemy, by każdy krok na trasie biegu był symbolem troski
              o to, co wspólne i cenne. Puszcza Pyzdrska zasługuje na więcej niż tylko spojrzenie zza szyby samochodu –
              zasługuje na obecność, poznanie i ochronę.
            </Paragraph>
          </div>
        </Col>
      </Row>
    </section>
  );
};

export default Mission;
