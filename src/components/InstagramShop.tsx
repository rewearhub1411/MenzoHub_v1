"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { getInstagramPosts } from "@/app/actions/instagram";
import { PlayIcon } from "@heroicons/react/24/solid";

const INSTAGRAM_USERNAME = "menzohub.jbp_official";
const INSTAGRAM_PROFILE_URL = `https://www.instagram.com/${INSTAGRAM_USERNAME}/`;

// Fallback images for when Instagram API is not configured
const fallbackPosts = [
  {
    id: "f1",
    mediaUrl: "https://images.unsplash.com/photo-1520975954732-57dd22299614?q=80&w=600&auto=format&fit=crop",
    permalink: INSTAGRAM_PROFILE_URL,
    mediaType: "IMAGE",
    caption: "",
  },
  {
    id: "f2",
    mediaUrl: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=600&auto=format&fit=crop",
    permalink: INSTAGRAM_PROFILE_URL,
    mediaType: "IMAGE",
    caption: "",
  },
  {
    id: "f3",
    mediaUrl: "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?q=80&w=600&auto=format&fit=crop",
    permalink: INSTAGRAM_PROFILE_URL,
    mediaType: "IMAGE",
    caption: "",
  },
  {
    id: "f4",
    mediaUrl: "https://images.unsplash.com/photo-1552374196-1ab2a1c593e8?q=80&w=600&auto=format&fit=crop",
    permalink: INSTAGRAM_PROFILE_URL,
    mediaType: "IMAGE",
    caption: "",
  },
  {
    id: "f5",
    mediaUrl: "https://images.unsplash.com/photo-1618886487325-f865f142b6a2?q=80&w=600&auto=format&fit=crop",
    permalink: INSTAGRAM_PROFILE_URL,
    mediaType: "IMAGE",
    caption: "",
  },
  {
    id: "f6",
    mediaUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=600&auto=format&fit=crop",
    permalink: INSTAGRAM_PROFILE_URL,
    mediaType: "VIDEO",
    caption: "",
  },
];

interface InstaPost {
  id: string;
  mediaUrl: string;
  permalink: string;
  mediaType: string;
  caption: string;
}

export default function InstagramShop() {
  const [posts, setPosts] = useState<InstaPost[]>(fallbackPosts);
  const [isLoading, setIsLoading] = useState(true);
  const [isLive, setIsLive] = useState(false);

  useEffect(() => {
    async function load() {
      setIsLoading(true);
      try {
        const result = await getInstagramPosts();
        if (result.success && result.posts.length > 0) {
          setPosts(result.posts);
          setIsLive(true);
        }
      } catch {
        // Use fallback
      }
      setIsLoading(false);
    }
    load();
  }, []);

  return (
    <section className="py-24 bg-background relative overflow-hidden border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 mb-12 relative z-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              {/* Instagram Icon */}
              <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#833AB4] via-[#FD1D1D] to-[#FCAF45] flex items-center justify-center">
                <svg className="h-6 w-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C16.67.014 16.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </div>
              <div>
                <h2 className="text-3xl md:text-4xl font-black text-foreground uppercase tracking-tighter">Shop Our Instagram</h2>
              </div>
            </div>
            <p className="text-foreground/70 md:text-base text-sm">
              Follow <a href={INSTAGRAM_PROFILE_URL} target="_blank" rel="noopener noreferrer" className="font-bold text-primary hover:underline underline-offset-4">@{INSTAGRAM_USERNAME}</a> for the latest drops & style inspo
            </p>
          </div>

          {/* Follow Button */}
          <a
            href={INSTAGRAM_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 shrink-0 bg-gradient-to-r from-[#833AB4] via-[#FD1D1D] to-[#FCAF45] px-5 py-3 sm:px-7 sm:py-3.5 rounded-full text-[10px] sm:text-[11px] font-black uppercase tracking-widest text-white hover:scale-105 active:scale-95 transition-all shadow-lg shadow-[#FD1D1D]/20 self-start sm:self-auto"
          >
            <svg className="h-4 w-4 sm:h-5 sm:w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C16.67.014 16.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
            </svg>
            Follow Us
          </a>
        </div>
      </div>

      {/* Posts Grid */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-2 md:gap-3 auto-rows-auto">
          {isLoading ? (
            [1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="aspect-[4/5] rounded-xl bg-card animate-pulse border border-border" />
            ))
          ) : (
            posts.slice(0, 6).map((post) => {
              const isReel = post.mediaType === "VIDEO";
              return (
                <a
                  key={post.id}
                  href={post.permalink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`relative group overflow-hidden bg-card/50 rounded-xl border border-border/50 ${
                    isReel ? 'aspect-[9/16] row-span-2' : 'aspect-square'
                  }`}
                >
                  <Image
                    src={post.mediaUrl}
                    alt={post.caption ? post.caption.slice(0, 60) : `Instagram post by @${INSTAGRAM_USERNAME}`}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, 16vw"
                  />

                  {/* Reel/Video indicator */}
                  {isReel && (
                    <div className="absolute top-3 right-3 z-10">
                      <div className="bg-black/50 backdrop-blur-sm rounded-lg px-2 py-1 flex items-center gap-1">
                        <PlayIcon className="h-3.5 w-3.5 text-white" />
                        <span className="text-[9px] font-bold text-white uppercase tracking-wider">Reel</span>
                      </div>
                    </div>
                  )}

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 sm:p-4">
                    <div className="flex items-center gap-2">
                      <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C16.67.014 16.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                      </svg>
                      <span className="text-white font-bold tracking-wider text-[10px] uppercase">{isReel ? 'Watch Reel' : 'View Post'}</span>
                    </div>
                  </div>
                </a>
              );
            })
          )}
        </div>
      </div>

      {/* Live indicator */}
      {isLive && (
        <div className="text-center mt-6">
          <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-text-secondary">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            Live from Instagram
          </span>
        </div>
      )}
    </section>
  );
}
