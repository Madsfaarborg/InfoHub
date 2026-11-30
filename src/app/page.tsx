import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight, AudioLines, ChartNoAxesCombined, Layers3 } from "lucide-react";
import { TaskFinder } from "@/components/task-finder";
import { NewsList } from "@/components/news-list";
import { readCatalog } from "@/lib/repository";
import { sortNews } from "@/lib/categories";
import styles from "./home.module.css";

export const dynamic = "force-dynamic";

const researchLinks = [
  { href: "/models", icon: Layers3, label: "Models", description: "See model families, settings, and benchmark scores." },
  { href: "/frontier-personalities", icon: AudioLines, label: "Frontier Personalities", description: "See how models approach the same work differently." },
  { href: "/compare", icon: ChartNoAxesCombined, label: "Compare", description: "Put estimated costs and performance in context." },
];

export default async function HomePage() {
  const { bundle, warning } = await readCatalog();
  const latestNews = sortNews(bundle.news).slice(0, 3);

  return (
    <>
      {warning ? <p className="catalog-warning" role="status">{warning}</p> : null}
      <section className={styles.hero} aria-labelledby="home-title">
        <div className={styles.heroArt} aria-hidden="true">
          <Image src="/images/optical-path.webp" alt="" fill preload sizes="(max-width: 740px) 100vw, (max-width: 1440px) 65vw, 920px" />
        </div>
        <div className={styles.heroCopy}>
          <p className={styles.kicker}>AI model guide</p>
          <h1 id="home-title"><span>Find the right AI model</span>{" "}<em>for the job.</em></h1>
          <p>Tell us what you’re working on. Get a model, the settings to start with, and a sense of what it’ll cost.</p>
          <div className={styles.heroActions}>
            <a className={`button ${styles.primaryAction}`} href="#model-picker">Find my model <ArrowDown size={18} aria-hidden="true" /></a>
            <Link className={styles.heroLink} href="/models">Browse models <ArrowUpRight size={16} aria-hidden="true" /></Link>
          </div>
        </div>
      </section>

      <div className={`content-width ${styles.chapter}`} id="model-picker" tabIndex={-1}>
        <TaskFinder models={bundle.models} home />
      </div>

      <section className={`content-width ${styles.chapter} ${styles.research}`} aria-labelledby="research-title">
        <div className={styles.researchArt} aria-hidden="true">
          <Image src="/images/optical-choices.webp" alt="" fill sizes="(max-width: 740px) 90vw, 560px" />
        </div>
        <div className={styles.researchCopy}>
          <p className={styles.kicker}>The research</p>
          <h2 id="research-title">Know what you’re choosing.</h2>
          <p>Check the evidence, see how a model works, and decide when it’s worth stepping up.</p>
          <ul className={styles.researchLinks}>
            {researchLinks.map(({ href, icon: Icon, label, description }) => (
              <li key={href}>
                <Link href={href}>
                  <Icon size={21} strokeWidth={1.6} aria-hidden="true" />
                  <span><strong>{label}</strong><span>{description}</span></span>
                  <ArrowRight size={18} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`content-width ${styles.chapter} ${styles.news}`} aria-labelledby="home-news-title">
        <div className="section-heading">
          <h2 id="home-news-title">AI tech news</h2>
          <Link className="text-button" href="/news">All news <ArrowRight size={16} aria-hidden="true" /></Link>
        </div>
        {latestNews.length ? <NewsList items={latestNews} /> : <div className="quiet-note"><p>Verified updates will appear here as they’re published.</p></div>}
      </section>
    </>
  );
}
