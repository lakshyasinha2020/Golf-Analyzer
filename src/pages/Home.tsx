import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion";

const courseScenes = [
  {
    name: "Cypress Point",
    caption: "Private light over the coast.",
    image: new URL("../assets/course-backgrounds/course-12-cypress-point-style.jpg", import.meta.url).href,
  },
  {
    name: "Pebble Beach",
    caption: "Wind, water, and a narrower line.",
    image: new URL("../assets/course-backgrounds/course-01-pebble-beach.jpg", import.meta.url).href,
  },
  {
    name: "Bandon Dunes",
    caption: "The swing held against open ground.",
    image: new URL("../assets/course-backgrounds/course-06-bandon-dunes.jpg", import.meta.url).href,
  },
  {
    name: "Riviera",
    caption: "Quiet pressure, measured frame by frame.",
    image: new URL("../assets/course-backgrounds/course-14-riviera.jpg", import.meta.url).href,
  },
];

const heroStats = [
  { value: "6", label: "swing phases tracked" },
  { value: "33", label: "pose landmarks read" },
  { value: "1", label: "clear next drill" },
];

const signalRows = [
  {
    label: "Frame",
    title: "Start with clean evidence.",
    body: "Upload or record the swing, then keep the whole body, club, and hands visible before the analysis begins.",
  },
  {
    label: "Sequence",
    title: "Read the movement in order.",
    body: "SwingGrade separates setup, takeaway, top, downswing, impact, and finish so the feedback stays tied to motion.",
  },
  {
    label: "Practice",
    title: "Leave with the next rep.",
    body: "The page ends with checkpoint notes and focused drills, not a cloud of vague advice.",
  },
];

const analysisNotes = ["posture", "tempo", "balance", "impact", "finish"];

const marqueeCourses = [
  "Cypress Point",
  "Pebble Beach",
  "St. Andrews",
  "Augusta National",
  "Bandon Dunes",
  "Riviera",
  "Pinehurst No. 2",
  "Torrey Pines",
  "Whistling Straits",
];

const headline = ["Welcome", "to", "a", "sharper", "round."];

const reveal: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0 },
};

const heroGroup: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.12 },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } },
};

const wordReveal: Variants = {
  hidden: { y: "115%" },
  show: { y: "0%", transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } },
};

export default function Home() {
  const prefersReducedMotion = useReducedMotion();
  const [activeScene, setActiveScene] = useState(0);
  const currentScene = courseScenes[activeScene];

  const heroRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress: pageProgress } = useScroll();
  const progressScaleX = useSpring(pageProgress, { stiffness: 120, damping: 28, mass: 0.4 });

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroContentY = useTransform(heroProgress, [0, 1], ["0%", "12%"]);
  const heroContentOpacity = useTransform(heroProgress, [0, 0.5], [1, 0]);
  const backdropY = useTransform(heroProgress, [0, 1], ["0%", "14%"]);

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    const interval = window.setInterval(() => {
      setActiveScene((index) => (index + 1) % courseScenes.length);
    }, 5200);

    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const sceneLabel = useMemo(() => `${currentScene.name}. ${currentScene.caption}`, [currentScene]);

  return (
    <main className="luxury-golf-page" data-theme="midnight">
      <motion.div
        className="golf-scroll-progress"
        aria-hidden="true"
        style={{ scaleX: prefersReducedMotion ? 1 : progressScaleX }}
      />

      <section ref={heroRef} className="golf-hero" aria-label="SwingGrade cinematic golf landing page">
        <motion.div
          className="golf-hero__backdrops"
          aria-hidden="true"
          style={{ y: prefersReducedMotion ? 0 : backdropY }}
        >
          {courseScenes.map((scene, index) => (
            <div
              className={`golf-hero__backdrop${index === activeScene ? " is-active" : ""}`}
              key={scene.name}
              style={{ backgroundImage: `url(${scene.image})` }}
            />
          ))}
        </motion.div>

        <div className="golf-hero__aurora" aria-hidden="true" />

        <motion.header
          className="golf-nav"
          aria-label="Primary"
          initial={{ opacity: 0, y: -14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <Link className="golf-wordmark" to="/">
            <span className="golf-wordmark__mark">SG</span>
            <span>SwingGrade</span>
          </Link>
          <Link className="golf-nav__cta" to="/analyzer">
            Analyze Swing
          </Link>
        </motion.header>

        <motion.div className="golf-hero__center" style={{ y: prefersReducedMotion ? 0 : heroContentY, opacity: prefersReducedMotion ? 1 : heroContentOpacity }}>
          <motion.div className="golf-hero__copy" initial="hidden" animate="show" variants={heroGroup}>
            <motion.p className="golf-kicker" variants={fadeUp}>
              <span className="golf-kicker__dot" aria-hidden="true" />
              Welcome to the private swing room
            </motion.p>

            <h1 aria-label={headline.join(" ")}>
              {headline.map((word, index) => (
                <span className="golf-headline__word" key={`${word}-${index}`} aria-hidden="true">
                  <motion.span
                    className="golf-headline__inner"
                    variants={prefersReducedMotion ? fadeUp : wordReveal}
                  >
                    {word}
                  </motion.span>
                </span>
              ))}
            </h1>

            <motion.p className="golf-hero__lede" variants={fadeUp}>
              Cinematic golf analysis for players who want the swing, the evidence, and the next practice decision in one quiet place.
            </motion.p>

            <motion.div className="golf-hero__actions" variants={fadeUp}>
              <Link className="golf-primary-cta" to="/analyzer">
                <span>Analyze Swing</span>
                <span className="golf-primary-cta__arrow" aria-hidden="true">
                  &rarr;
                </span>
              </Link>
              <span className="golf-hero__aside">Upload, record, or review a sample swing.</span>
            </motion.div>

            <motion.dl className="golf-hero__stats" variants={fadeUp}>
              {heroStats.map((stat) => (
                <div className="golf-stat" key={stat.label}>
                  <dt>{stat.value}</dt>
                  <dd>{stat.label}</dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>
        </motion.div>

        <div className="golf-hero__footer">
          <p aria-live="polite">{sceneLabel}</p>
          <div className="golf-scene-tabs" aria-label="Course background selector">
            {courseScenes.map((scene, index) => (
              <button
                aria-pressed={index === activeScene}
                className={index === activeScene ? "is-active" : ""}
                key={scene.name}
                onClick={() => setActiveScene(index)}
                type="button"
              >
                {String(index + 1).padStart(2, "0")}
              </button>
            ))}
          </div>
        </div>

        {!prefersReducedMotion ? (
          <motion.div
            className="golf-scroll-cue"
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.8 }}
          >
            <span>Scroll</span>
            <span className="golf-scroll-cue__rail">
              <motion.span
                className="golf-scroll-cue__dot"
                animate={{ y: [0, 16, 0], opacity: [0.2, 1, 0.2] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: "easeInOut" }}
              />
            </span>
          </motion.div>
        ) : null}
      </section>

      <div className="golf-marquee" aria-hidden="true">
        <div className={`golf-marquee__track${prefersReducedMotion ? " is-static" : ""}`}>
          {[...marqueeCourses, ...marqueeCourses].map((course, index) => (
            <span className="golf-marquee__item" key={`${course}-${index}`}>
              {course}
              <span className="golf-marquee__sep">&#9679;</span>
            </span>
          ))}
        </div>
      </div>

      <motion.section
        className="golf-editorial"
        initial="hidden"
        transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
        variants={reveal}
        viewport={{ once: true, amount: 0.3 }}
        whileInView="show"
      >
        <p className="golf-section-label">Private analysis</p>
        <div className="golf-editorial__grid">
          <h2>The course is cinematic. The feedback stays practical.</h2>
          <p>
            SwingGrade keeps the page dark, calm, and focused so the video remains the subject. The analyzer turns each uploaded swing into checkpoints, confidence notes, and drills you can take back to the range.
          </p>
        </div>
      </motion.section>

      <section className="golf-signal-stack" aria-label="SwingGrade analysis flow">
        {signalRows.map((row, index) => (
          <motion.article
            className="golf-signal-row"
            initial="hidden"
            key={row.label}
            transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
            variants={reveal}
            viewport={{ once: true, amount: 0.35 }}
            whileInView="show"
          >
            <div className="golf-signal-row__head">
              <span className="golf-signal-row__index">{String(index + 1).padStart(2, "0")}</span>
              <span className="golf-signal-row__label">{row.label}</span>
            </div>
            <h3>{row.title}</h3>
            <p>{row.body}</p>
          </motion.article>
        ))}
      </section>

      <section className="golf-suite" aria-label="Analyzer preview">
        <motion.div
          className="golf-suite__panel"
          initial="hidden"
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          variants={reveal}
          viewport={{ once: true, amount: 0.3 }}
          whileInView="show"
        >
          <div className="golf-suite__image" aria-hidden="true">
            <img alt="" loading="lazy" src={courseScenes[2].image} />
          </div>
          <div className="golf-suite__copy">
            <p className="golf-section-label">Analysis suite</p>
            <h2>Made for the moment between swings.</h2>
            <p>
              The landing page leads to the same working analyzer: video capture, pose review, phase scoring, comparison notes, and a practice plan that fits the next session.
            </p>
            <div className="golf-note-strip" aria-label="Analysis categories">
              {analysisNotes.map((note, index) => (
                <motion.span
                  key={note}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.6 }}
                  transition={{ duration: 0.45, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
                >
                  {note}
                </motion.span>
              ))}
            </div>
            <Link className="golf-text-cta" to="/analyzer">
              Open analyzer <span aria-hidden="true">&rarr;</span>
            </Link>
          </div>
        </motion.div>
      </section>

      <footer className="golf-footer">
        <p>Welcome back to the range with a plan.</p>
        <div>
          <span>SwingGrade</span>
          <Link to="/analyzer">Analyze Swing</Link>
        </div>
      </footer>
    </main>
  );
}
