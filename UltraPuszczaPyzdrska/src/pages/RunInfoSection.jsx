import React from "react";
import { useInView } from "react-intersection-observer";
import { Link } from "react-router-dom";
import "animate.css";
import {
  LuTrees,
  LuUsers,
  LuZap,
  LuMapPin,
  LuFlag,
  LuFacebook,
  LuCircleHelp,
} from "react-icons/lu";
import IconBadge from "../components/IconBadge";
import photo from "/blog_images/2-edycja-ultra-puszcza-bieg-4.webp";

const FB_EVENT = "https://www.facebook.com/events/1064893433045718";

const perks = [
  [LuTrees, "Poczujesz puls natury – las, wiatr, wolność."],
  [LuUsers, "Dołączysz do biegowej paczki, która żyje pasją!"],
  [LuZap, "Złapiesz wakacyjny flow i przekroczysz swoje granice!"],
];

const RunInfoSection = () => {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });
  const anim = (name) =>
    inView ? `animate__animated ${name}` : "display_none";

  return (
    <section className="section" id="informacje-o-biegu" ref={ref}>
      <div className="container run-info">
        <div className={`run-info__text ${anim("animate__fadeInLeft--short")}`}>
          <span className="eyebrow">Edycja 2027</span>
          <h2 className="display run-info__title">
            Bieg przez Puszczę.
            <br />
            <span>Bo dookoła już było.</span>
          </h2>

          <p className="lead">
            Dwa razy okrążyliśmy Puszczę Pyzdrską – i wystarczy. Teraz wchodzimy
            do środka, żeby poznać „Wielkopolskie Bieszczady” od podszewki.
            Start jak zawsze w Pyzdrach, przez gminę Ceków-Kolonia, aż na metę w
            Stawiszynie.
          </p>

          <blockquote className="run-info__quote">
            Nie liczy się czas – liczy się, że jesteś.
          </blockquote>

          <ul className="run-info__perks">
            {perks.map(([icon, text]) => (
              <li key={text}>
                <IconBadge icon={icon} size={40} />
                <span>{text}</span>
              </li>
            ))}
          </ul>

          <div className="run-info__actions">
            <a
              className="btn btn-dark"
              href={FB_EVENT}
              target="_blank"
              rel="noopener noreferrer"
            >
              <LuFacebook aria-hidden="true" /> Dołącz do wydarzenia
            </a>
            <Link className="run-info__link" to="/#faq">
              <LuCircleHelp aria-hidden="true" /> Najczęściej zadawane pytania
            </Link>
          </div>
        </div>

        <div className={`run-info__media ${anim("animate__fadeInUp--short")}`}>
          <div className="run-info__photo zoom">
            <img
              src={photo}
              alt="Biegacze Ultra Puszczy na leśnej drodze"
              loading="lazy"
              width={1620}
              height={1080}
            />
          </div>

          <div className="date-card" aria-label="31 lipca 2027, sobota">
            <span className="date-card__day">Sobota</span>
            <span className="display date-card__num">31</span>
            <span className="date-card__month">Lipca 2027</span>
            <span className="date-card__route">
              <LuMapPin aria-hidden="true" /> Pyzdry
              <span className="date-card__arrow" aria-hidden="true">→</span>
              <LuFlag aria-hidden="true" /> Stawiszyn
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RunInfoSection;
