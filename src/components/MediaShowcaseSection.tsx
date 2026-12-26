import { useState } from 'react';
import { ExternalLink, Instagram, Play, Youtube } from 'lucide-react';
import { BUSINESS, INSTAGRAM_FEED, YOUTUBE_FILMS } from '../data/business';
import { SmartImage } from './SmartImage';

export function MediaShowcaseSection() {
  const [playingId, setPlayingId] = useState<string | null>(null);

  return (
    <>
      <section className="py-16 sm:py-24 bg-[#0B0907]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs tracking-[0.2em] uppercase text-[#C9A45C]">
                Wedding Cinema & Teasers
              </p>
              <h2 className="font-display text-section-fluid font-semibold text-[#F5F0E6] mt-2 text-balance">
                Cinematic Films on YouTube
              </h2>
            </div>
            <a
              href={BUSINESS.youtubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-[#E0C383] hover:text-[#F5F0E6] transition-colors whitespace-nowrap"
            >
              <Youtube className="w-4 h-4" aria-hidden="true" />
              Visit YouTube Channel
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 items-stretch">
            {YOUTUBE_FILMS.map((film) => {
              const isPlaying = playingId === film.id;
              return (
                <article
                  key={film.id}
                  className="bg-[#12100E] rounded-xl overflow-hidden flex flex-col h-full transition-colors"
                >
                  <div className="relative aspect-video w-full bg-[#0B0907] overflow-hidden shrink-0">
                    {isPlaying ? (
                      <iframe
                        src={`https://www.youtube.com/embed/${film.embedId}?autoplay=1&rel=0`}
                        title={film.title}
                        className="absolute inset-0 w-full h-full border-0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <button
                        type="button"
                        data-card-media="true"
                        onClick={() => setPlayingId(film.id)}
                        aria-label={`Play ${film.title}`}
                        className="group absolute inset-0 w-full h-full p-0 block cursor-pointer"
                      >
                        <SmartImage
                          src={film.thumbnail}
                          alt={`${film.title} thumbnail by ASN Photography Memories`}
                          className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex items-center justify-center">
                          <span className="w-14 h-14 rounded-full bg-[#D99F44] text-[#0B0907] flex items-center justify-center shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-transform duration-200 group-hover:scale-110 group-hover:bg-[#E8B865]">
                            <Play className="w-5 h-5 fill-current ml-0.5" aria-hidden="true" />
                          </span>
                        </div>
                        <span className="absolute bottom-3 right-3 text-xs text-[#F8F4EC] bg-black/75 px-2 py-0.5 rounded tabular-nums">
                          {film.duration}
                        </span>
                      </button>
                    )}
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-start">
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#E0A64B]">
                      {film.location}
                    </p>
                    <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#F8F4EC] mt-1.5 leading-snug">
                      {film.title}
                    </h3>
                    <p className="text-xs text-[#C1B7A8] mt-1.5 leading-relaxed">{film.subtitle}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-24 bg-[#0B0907]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[11px] tracking-[0.22em] uppercase text-[#E0A64B]">Recent Highlights</p>
              <h2 className="font-display text-section-fluid font-semibold text-[#F8F4EC] mt-2">
                Follow {BUSINESS.instagramHandle}
              </h2>
            </div>
            <a
              href={BUSINESS.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-btn-fluid inline-flex items-center gap-2 px-5 py-2.5 bg-[#1C1610] rounded-full font-semibold text-[#E8B865] hover:bg-[#D99F44] hover:text-[#0B0907] transition-colors whitespace-nowrap"
            >
              <Instagram className="w-4 h-4" aria-hidden="true" />
              Open Instagram Feed
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-6 gap-4 lg:gap-6">
            {INSTAGRAM_FEED.map((post) => (
              <a
                key={post.id}
                href={BUSINESS.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative h-[280px] lg:h-[380px] w-full rounded-lg overflow-hidden bg-[#14100C] block transition-colors"
              >
                <SmartImage
                  src={post.image}
                  alt={post.alt}
                  className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-3">
                  <p className="text-xs text-[#F8F4EC] leading-snug">{post.caption}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
