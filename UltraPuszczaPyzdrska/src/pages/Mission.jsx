import React from 'react';
import { useInView } from 'react-intersection-observer';
import 'animate.css';

const Mission = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

  return (
    <section className="section on-dark mission" id="puszcza-pyzdrska">
      <div
        ref={ref}
        className={`container ${inView ? 'animate__animated animate__fadeInUp--short' : 'display_none'}`}
      >
        <span className="eyebrow">Nasz cel</span>
        <p className="display mission__statement">
          Puszcza Pyzdrska zasługuje na więcej niż spojrzenie zza szyby samochodu.
        </p>

        <div className="mission__columns">
          <p>
            Bieg Ultra Puszcza to coś więcej niż tylko sportowe wyzwanie. Naszą misją jest
            przywrócenie uwagi do wyjątkowego, choć wciąż mało znanego obszaru przyrodniczego, jakim
            jest Puszcza Pyzdrska. To dzikie i zielone serce Wielkopolski, które wciąż skrywa wiele
            naturalnych tajemnic. Chcemy, by mieszkańcy regionu i cała Polska zobaczyli w niej nie
            tylko tło do aktywności fizycznej, ale przede wszystkim miejsce warte ochrony, docenienia
            i wspólnego odkrywania.
          </p>
          <p>
            Bieg łączy w sobie pasję do ruchu i potrzebę bycia blisko natury. Puszcza to nie tylko
            drzewa – to także siedlisko dzikich zwierząt, unikatowe krajobrazy, czyste powietrze i
            spokój, którego coraz mniej. Chcemy promować odpowiedzialną turystykę, lokalną tożsamość
            i ideę życia w rytmie natury.
          </p>
          <p>
            Poprzez naszą inicjatywę budujemy społeczność, która wierzy, że sport może służyć czemuś
            większemu: budowaniu więzi z miejscem, ludźmi i przyrodą. Chcemy, by każdy krok na trasie
            biegu był symbolem troski o to, co wspólne i cenne – bo Puszcza zasługuje na obecność,
            poznanie i ochronę.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Mission;
