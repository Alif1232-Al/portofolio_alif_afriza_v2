import Container from "@/components/common/Container";
import SectionTitle from "@/components/common/SectionTitle";

import SpotifyCard from "@/components/cards/SpotifyCard";

import { playlist } from "@/data/playlist";

const SpotifyPreview = () => {
  return (
    <section className="py-32">
      <Container>
        <SectionTitle
          title="Music Vibes"
          subtitle="Music that inspires my creativity while building modern web experiences."
        />

        <div className="space-y-5">
          {playlist.map((song) => (
            <SpotifyCard
              key={song.id}
              title={song.title}
              artist={song.artist}
              image={song.image}
              url={song.url}
            />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default SpotifyPreview;