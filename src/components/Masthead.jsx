import { useEffect, useState } from "react";

const DAY = 86400000;
const FIRST_EDITION = Date.UTC(2026, 11, 10);
const dateFormat = new Intl.DateTimeFormat("en-IN", {
  timeZone: "Asia/Kolkata", weekday: "long", day: "numeric", month: "long", year: "numeric",
});
const partsFormat = new Intl.DateTimeFormat("en", {
  timeZone: "Asia/Kolkata", year: "numeric", month: "2-digit", day: "2-digit",
});

export function getEdition(now = new Date()) {
  const parts = Object.fromEntries(partsFormat.formatToParts(now).map(part => [part.type, part.value]));
  const day = Date.UTC(Number(parts.year), Number(parts.month) - 1, Number(parts.day));
  return {
    number: Math.max(1, Math.floor((day - FIRST_EDITION) / DAY) + 1),
    date: dateFormat.format(now),
    iso: parts.year + "-" + parts.month + "-" + parts.day,
  };
}

export default function Masthead() {
  const [edition, setEdition] = useState(getEdition);
  useEffect(() => {
    let timer;
    function refresh() {
      clearTimeout(timer);
      setEdition(getEdition());
      // Kolkata is UTC+05:30 throughout the year.
      const untilMidnight = DAY - ((Date.now() + 19800000) % DAY);
      timer = setTimeout(refresh, untilMidnight + 50);
    }
    refresh();
    window.addEventListener("focus", refresh);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("focus", refresh);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, []);
  return (
    <div className="masthead">
      <div className="edition-line">
        <span>Noida, India</span>
        <time dateTime={edition.iso}>{edition.date}</time>
        <span>Edition No. {String(edition.number).padStart(3, "0")}</span>
      </div>
      <a className="paper-title" href="#home" aria-label="Sarthak Saxena home">The Sarthak Chronicle</a>
      <p>Salesforce · Agentforce · Data Cloud</p>
    </div>
  );
}
