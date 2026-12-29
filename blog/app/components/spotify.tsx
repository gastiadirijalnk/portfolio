interface SpotifyArtistEmbedProps {
  artistId?: string;
  height?: number;
  width?: number | string;
  theme?: "0" | "1";
}

export default function SpotifyArtistEmbed({
  artistId = "7t9ql7tzOArsdQaQUNDhce",
  height = 352,
  width = "95%",
  theme = "0",
}: SpotifyArtistEmbedProps) {
  return (
    <div
      className="w-full overflow-hidden rounded-xl  mx-auto"
      style={{ width }}
    >
      <iframe
        className="gap-4"
        data-testid="embed-iframe"
        src="https://open.spotify.com/embed/artist/7t9ql7tzOArsdQaQUNDhce?utm_source=generator&si=f3ec2bb7f0d241f6"
        width="100%"
        height="352"
        allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
        loading="lazy"
      ></iframe>
    </div>
  );
}
