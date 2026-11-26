import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown } from 'lucide-react';
import { CinematicStoryCanvas } from '../three-d/CinematicStoryCanvas';
import { MENU_ITEMS } from '../../data/menu';
import { formatINR, prefersReducedMotion } from '../../lib/utils';
import { useStore } from '../../context/StoreContext';
import { CafeImage } from '../ui/CafeImage';

gsap.registerPlugin(ScrollTrigger);

interface ChapterMeta {
  id: string;
  num: string;
  kicker: string;
  title: string;
  body: string;
  bg: string;
}

const CHAPTERS: ChapterMeta[] = [
  {
    id: 'chapter-1',
    num: '01',
    kicker: 'Nothing Before Coffee · Est. 2017',
    title: 'COFFEE IS MORE THAN A DRINK.',
    body: "It's a feeling. A moment. An experience.",
    bg: '#0D0907',
  },
  {
    id: 'chapter-2',
    num: '02',
    kicker: '02. Chikmagalur & Coorg Arabica',
    title: 'Freshly Roasted Indian Estates.',
    body: 'Selected from shaded Karnataka estates and roasted for bold cocoa depth, bright aromatics, and smooth hazelnut crema.',
    bg: '#140D09',
  },
  {
    id: 'chapter-3',
    num: '03',
    kicker: '03. The Extraction Pour',
    title: 'Precision Pour at 93°C.',
    body: 'Freshly ground espresso pours rich and velvety into crystal glassware—never instant coffee, never shortcuts.',
    bg: '#1A110C',
  },
  {
    id: 'chapter-4',
    num: '04',
    kicker: '04. The Shrappe & Cloud Swirl',
    title: 'Velvety Cream Meets Espresso.',
    body: 'Cold milk, vanilla ice cream, and sea-salt caramel cloud foam swirl into dark espresso to create our signature thick Shrappe.',
    bg: '#21150E',
  },
  {
    id: 'chapter-5',
    num: '05',
    kicker: '05. Pure Sensory Energy',
    title: 'Nothing Comes Before Coffee.',
    body: 'Born in Jaipur in 2017 and loved across Gandhinagar, Ahmedabad, Udaipur, and New Delhi.',
    bg: '#19100B',
  },
  {
    id: 'chapter-6',
    num: '06',
    kicker: '06. Signature Creations',
    title: 'Iconic Shrappes & Hot Brews.',
    body: 'Explore the creations served daily at Siddhraj Z Square, Kudasan and across our cafés nationwide.',
    bg: '#120C09',
  },
  {
    id: 'chapter-7',
    num: '07',
    kicker: '07. Explore the Bar',
    title: 'Step Inside the Café Menu.',
    body: 'Fourteen curated categories spanning Hot & Cold Coffees, Signature Shrappes, Cloud Series, Matcha, and Café Bites.',
    bg: '#0D0907',
  },
];

export const CinematicScrollExperience: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const bgLayerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const { setQuickViewItem } = useStore();

  const showcaseItems = MENU_ITEMS.filter((m) => m.isFeatured).slice(0, 3);

  const activeChapterRef = useRef(0);
  const [inStoryStage, setInStoryStage] = useState(true);
  const inStoryRef = useRef(true);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reduced = prefersReducedMotion();

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: container,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        onUpdate: (self) => {
          // Story transitions complete across first 88% of container height, leaving beans floating continuously into lower page
          const storyProgress = Math.min(1, self.progress / 0.88);
          scrollProgressRef.current = storyProgress;

          const activeInStory = self.progress < 0.96;
          if (activeInStory !== inStoryRef.current) {
            inStoryRef.current = activeInStory;
            setInStoryStage(activeInStory);
          }

          const idx = Math.min(
            CHAPTERS.length - 1,
            Math.floor(storyProgress * CHAPTERS.length)
          );
          if (idx !== activeChapterRef.current) {
            activeChapterRef.current = idx;
            setActiveChapter(idx);
            if (bgLayerRef.current) {
              bgLayerRef.current.style.backgroundColor = CHAPTERS[idx].bg;
            }
          }
        },
      });

      if (!reduced) {
        gsap.from('.hero-char', {
          y: 30,
          opacity: 0,
          duration: 0.75,
          stagger: 0.022,
          ease: 'power3.out',
          delay: 0.2,
        });

        gsap.from('.hero-sub-reveal', {
          y: 18,
          opacity: 0,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          delay: 0.65,
        });

        gsap.utils.toArray<HTMLElement>('.story-chapter-card').forEach((el, i) => {
          const fromX = i % 2 === 0 ? -32 : 32;
          gsap.fromTo(
            el,
            { opacity: 0, x: fromX, y: 18 },
            {
              opacity: 1,
              x: 0,
              y: 0,
              duration: 0.65,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: el,
                start: 'top 80%',
                end: 'top 35%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });

        gsap.utils.toArray<HTMLElement>('.showcase-depth-card').forEach((card, i) => {
          gsap.fromTo(
            card,
            {
              opacity: 0,
              y: 36 + i * 14,
              scale: 0.96,
            },
            {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.65,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 86%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        });
      }
    }, container);

    return () => ctx.revert();
  }, []);

  const jumpToChapter = (index: number) => {
    const el = document.getElementById(CHAPTERS[index].id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const heroTitle = CHAPTERS[0].title;

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Persistent Full-Viewport 3D Canvas Stage (flows behind entire HomePage without horizontal seam) */}
      <div className="fixed inset-0 w-full h-screen overflow-hidden z-0 pointer-events-none">
        <div
          ref={bgLayerRef}
          className="absolute inset-0 transition-colors duration-700"
          style={{ backgroundColor: '#0D0907' }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 48%, rgba(198,134,66,0.16) 0%, rgba(13,9,7,0) 62%)',
          }}
        />
        <CinematicStoryCanvas scrollProgressRef={scrollProgressRef} />
      </div>

      {/* Right-edge Chapter Progress Rail (visible while in 7 story chapters) */}
      {inStoryStage && (
        <div
          className="hidden lg:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
          aria-label="Story chapter progress"
        >
          {CHAPTERS.map((ch, idx) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => jumpToChapter(idx)}
              className="group flex items-center gap-2.5 text-right py-1"
            >
              <span
                className={`text-[11px] font-medium transition-opacity duration-200 ${
                  activeChapter === idx
                    ? 'opacity-100 text-[#E5B869]'
                    : 'opacity-0 group-hover:opacity-75 text-[#EFE6DA]'
                }`}
              >
                {ch.num}
              </span>
              <span
                className={`block h-0.5 rounded-full transition-all duration-300 ${
                  activeChapter === idx
                    ? 'w-7 bg-[#E5B869]'
                    : 'w-3 bg-[#EFE6DA]/30 group-hover:bg-[#EFE6DA]/70'
                }`}
              />
            </button>
          ))}
        </div>
      )}

      {/* 7 Scrolling Story Chapters Layered Cleanly Above Persistent 3D Stage */}
      <div className="relative z-10">
        {/* CHAPTER 1: Full-Screen Hero */}
        <section
          id="chapter-1"
          className="min-h-screen flex flex-col justify-between max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 sm:pt-28 pb-8 sm:pb-12"
        >
          <div className="max-w-3xl mt-4 sm:mt-16">
            <p className="hero-sub-reveal text-[11px] sm:text-xs font-medium tracking-widest uppercase text-[#E5B869] mb-3 sm:mb-4">
              {CHAPTERS[0].kicker}
            </p>
            <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.25rem] font-bold tracking-tight text-[#FAF6F0] leading-[1.03] text-balance">
              {heroTitle.split(' ').map((word, wIdx) => (
                <span key={wIdx} className="inline-block mr-2.5 sm:mr-4 whitespace-nowrap">
                  {word.split('').map((ch, cIdx) => (
                    <span key={cIdx} className="hero-char inline-block">
                      {ch}
                    </span>
                  ))}
                </span>
              ))}
            </h1>
            <p className="hero-sub-reveal mt-3.5 sm:mt-5 text-base sm:text-xl text-[#EFE6DA]/85 max-w-xl leading-relaxed">
              {CHAPTERS[0].body}
            </p>

            <div className="hero-sub-reveal mt-6 sm:mt-8 flex flex-wrap items-center gap-3 sm:gap-4">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-lg bg-[#C68642] hover:bg-[#E5B869] text-[#0D0907] text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Explore Menu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-lg border border-[#EFE6DA]/30 hover:border-[#E5B869] bg-[#0D0907]/75 text-[#FAF6F0] hover:text-[#E5B869] text-xs font-bold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 min-h-[44px]"
              >
                <span>Discover Our Story</span>
              </Link>
            </div>
          </div>

          <div className="hero-sub-reveal flex items-center justify-between gap-4 pt-6 sm:pt-8 border-t border-[#3D261C]/40 text-[11px] sm:text-xs text-[#EFE6DA]/65">
            <span className="truncate">Gandhinagar · Ahmedabad · Jaipur · Udaipur · New Delhi</span>
            <button
              type="button"
              onClick={() => jumpToChapter(1)}
              className="inline-flex items-center gap-1.5 text-[#E5B869] hover:text-[#FAF6F0] transition-colors whitespace-nowrap shrink-0"
            >
              <span>Scroll the Craft</span>
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* CHAPTER 2: Falling Beans */}
        <section
          id="chapter-2"
          className="min-h-[72vh] sm:min-h-[88vh] flex items-end sm:items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:py-24"
        >
          <div className="story-chapter-card max-w-sm lg:max-w-[400px] bg-[#0D0907]/90 border border-[#3D261C]/75 rounded-xl p-6 sm:p-7 shadow-2xl shadow-black/40">
            <p className="text-xs font-medium text-[#E5B869] mb-2">{CHAPTERS[1].kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF6F0] leading-tight text-balance">
              {CHAPTERS[1].title}
            </h2>
            <p className="mt-3 text-sm text-[#EFE6DA]/75 leading-relaxed">
              {CHAPTERS[1].body}
            </p>
          </div>
        </section>

        {/* CHAPTER 3: Espresso Pour */}
        <section
          id="chapter-3"
          className="min-h-[72vh] sm:min-h-[88vh] flex items-end sm:items-center justify-end max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:py-24"
        >
          <div className="story-chapter-card max-w-sm lg:max-w-[400px] bg-[#0D0907]/90 border border-[#3D261C]/75 rounded-xl p-6 sm:p-7 shadow-2xl shadow-black/40">
            <p className="text-xs font-medium text-[#E5B869] mb-2">{CHAPTERS[2].kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF6F0] leading-tight text-balance">
              {CHAPTERS[2].title}
            </h2>
            <p className="mt-3 text-sm text-[#EFE6DA]/75 leading-relaxed">
              {CHAPTERS[2].body}
            </p>
          </div>
        </section>

        {/* CHAPTER 4: Milk Swirl */}
        <section
          id="chapter-4"
          className="min-h-[72vh] sm:min-h-[88vh] flex items-end sm:items-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:py-24"
        >
          <div className="story-chapter-card max-w-sm lg:max-w-[400px] bg-[#0D0907]/90 border border-[#3D261C]/75 rounded-xl p-6 sm:p-7 shadow-2xl shadow-black/40">
            <p className="text-xs font-medium text-[#E5B869] mb-2">{CHAPTERS[3].kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF6F0] leading-tight text-balance">
              {CHAPTERS[3].title}
            </h2>
            <p className="mt-3 text-sm text-[#EFE6DA]/75 leading-relaxed">
              {CHAPTERS[3].body}
            </p>
          </div>
        </section>

        {/* CHAPTER 5: Coffee Splash */}
        <section
          id="chapter-5"
          className="min-h-[72vh] sm:min-h-[88vh] flex items-end sm:items-center justify-end max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-16 sm:py-24"
        >
          <div className="story-chapter-card max-w-sm lg:max-w-[400px] bg-[#0D0907]/90 border border-[#3D261C]/75 rounded-xl p-6 sm:p-7 shadow-2xl shadow-black/40">
            <p className="text-xs font-medium text-[#E5B869] mb-2">{CHAPTERS[4].kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF6F0] leading-tight text-balance">
              {CHAPTERS[4].title}
            </h2>
            <p className="mt-3 text-sm text-[#EFE6DA]/75 leading-relaxed">
              {CHAPTERS[4].body}
            </p>
          </div>
        </section>

        {/* CHAPTER 6: Featured Creations Showcase */}
        <section
          id="chapter-6"
          className="min-h-[90vh] flex flex-col justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20"
        >
          <div className="story-chapter-card max-w-xl mb-10 bg-[#0D0907]/75 border border-[#3D261C]/70 rounded-xl p-6">
            <p className="text-xs font-medium text-[#E5B869] mb-2">{CHAPTERS[5].kicker}</p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF6F0] text-balance">
              {CHAPTERS[5].title}
            </h2>
            <p className="mt-2 text-sm text-[#EFE6DA]/75">{CHAPTERS[5].body}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {showcaseItems.map((item) => (
              <div
                key={item.id}
                className="showcase-depth-card bg-[#1A120E]/92 border border-[#3D261C]/80 rounded-xl overflow-hidden flex flex-col"
              >
                <Link to={`/menu/${item.slug}`} className="aspect-[4/3] overflow-hidden block">
                  <CafeImage
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                  />
                </Link>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs text-[#E5B869]">{item.category}</p>
                    <h3 className="font-display text-2xl font-semibold text-[#FAF6F0] mt-1">
                      {item.name}
                    </h3>
                    <p className="text-xs text-[#EFE6DA]/70 mt-1.5 line-clamp-2">
                      {item.description}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-[#3D261C]/60">
                    <span className="text-sm font-semibold text-[#FAF6F0] tabular-nums">
                      {formatINR(item.price)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQuickViewItem(item)}
                      className="px-3.5 py-1.5 rounded-lg bg-[#C68642] hover:bg-[#E5B869] text-[#0D0907] text-xs font-semibold transition-colors"
                    >
                      Quick View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CHAPTER 7: Transition into Menu */}
        <section
          id="chapter-7"
          className="min-h-[65vh] flex items-center justify-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center"
        >
          <div className="story-chapter-card max-w-2xl bg-[#0D0907]/80 border border-[#C68642]/40 rounded-xl p-8 sm:p-10">
            <p className="text-xs font-medium text-[#E5B869] mb-2">{CHAPTERS[6].kicker}</p>
            <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF6F0] text-balance">
              {CHAPTERS[6].title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#EFE6DA]/75 leading-relaxed">
              {CHAPTERS[6].body}
            </p>
            <div className="mt-7 flex flex-wrap justify-center gap-4">
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C68642] hover:bg-[#E5B869] text-[#0D0907] text-xs font-bold tracking-wider uppercase transition-colors"
              >
                <span>Explore Full Menu</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/stores"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-[#3D261C] hover:border-[#E5B869] text-[#FAF6F0] text-xs font-bold tracking-wider uppercase transition-colors"
              >
                <span>Find a Café Near You</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
