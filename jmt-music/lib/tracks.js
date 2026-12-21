import catalog from "@/tracks.json";
import waveforms from "@/lib/waveforms.json";

export const genres = catalog.genres;

export function getGenreName(id) {
  return genres.find((genre) => genre.id === id)?.name ?? id;
}

/** Tracks shown in the site player, in their set order, with waveform peaks and duration. */
export const portfolio = catalog.tracks
  .filter((track) => track.portfolioOrder)
  .sort((a, b) => a.portfolioOrder - b.portfolioOrder)
  .map((track) => ({
    id: track.slug,
    title: track.title,
    genre: getGenreName(track.genre),
    audio: track.audioUrl,
    duration: waveforms.tracks[track.slug]?.duration ?? 0,
    peaks: waveforms.tracks[track.slug]?.peaks ?? []
  }));

export const DEFAULT_TRACK = "days-gone-by";
