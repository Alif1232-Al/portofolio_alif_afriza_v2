import Image from "next/image";

interface SpotifyCardProps {
  title: string;
  artist: string;
  image: string;
  url: string;
}

const SpotifyCard = ({
  title,
  artist,
  image,
  url,
}: SpotifyCardProps) => {
  return (
    <a
      href={url}
      target="_blank"
      className="glass p-5 rounded-3xl flex items-center gap-5 hover:scale-[1.02] transition-all duration-300"
    >
      <Image
        src={image}
        alt={title}
        width={80}
        height={80}
        className="w-20 h-20 rounded-2xl object-cover"
      />

      <div>
        <h3 className="font-semibold text-lg">
          {title}
        </h3>

        <p className="text-zinc-400">
          {artist}
        </p>
      </div>
    </a>
  );
};

export default SpotifyCard;