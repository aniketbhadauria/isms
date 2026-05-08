import React, { createContext, useContext, useState, type ReactNode } from "react";

export interface Wallpaper {
  id: string;
  name: string;
  url: string;
  accent: string; // for tinting glass elements
}

export const WALLPAPERS: Wallpaper[] = [
  {
    id: "sonoma-hills",
    name: "Sonoma Hills",
    url: "https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?w=1920&q=80&fit=crop",
    accent: "rgba(52, 168, 83, 0.15)",
  },
  {
    id: "aurora",
    name: "Aurora",
    url: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=1920&q=80&fit=crop",
    accent: "rgba(103, 58, 183, 0.18)",
  },
  {
    id: "ocean-calm",
    name: "Ocean Calm",
    url: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=1920&q=80&fit=crop",
    accent: "rgba(2, 136, 209, 0.15)",
  },
  {
    id: "sunset-glow",
    name: "Sunset Glow",
    url: "https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=1920&q=80&fit=crop",
    accent: "rgba(255, 87, 34, 0.15)",
  },
  {
    id: "misty-mountains",
    name: "Misty Mountains",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1920&q=80&fit=crop",
    accent: "rgba(55, 71, 79, 0.18)",
  },
  {
    id: "cherry-blossom",
    name: "Cherry Blossom",
    url: "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=1920&q=80&fit=crop",
    accent: "rgba(233, 30, 99, 0.12)",
  },
  {
    id: "desert-dunes",
    name: "Desert Dunes",
    url: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=1920&q=80&fit=crop",
    accent: "rgba(255, 193, 7, 0.14)",
  },
  {
    id: "starry-night",
    name: "Starry Night",
    url: "https://images.unsplash.com/photo-1475274047050-1d0c0975c63e?w=1920&q=80&fit=crop",
    accent: "rgba(25, 118, 210, 0.2)",
  },
];

interface WallpaperContextType {
  wallpaper: Wallpaper;
  setWallpaper: (w: Wallpaper) => void;
}

const WallpaperContext = createContext<WallpaperContextType | undefined>(undefined);

export function WallpaperProvider({ children }: { children: ReactNode }) {
  const [wallpaper, setWallpaper] = useState<Wallpaper>(WALLPAPERS[0]);

  return (
    <WallpaperContext.Provider value={{ wallpaper, setWallpaper }}>
      {children}
    </WallpaperContext.Provider>
  );
}

export function useWallpaper() {
  const ctx = useContext(WallpaperContext);
  if (!ctx) throw new Error("useWallpaper must be used within WallpaperProvider");
  return ctx;
}
