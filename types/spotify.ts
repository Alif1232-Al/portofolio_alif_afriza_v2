export interface SpotifyTrack {
  track: {
    id: string;

    name: string;

    external_urls: {
      spotify: string;
    };

    album: {
      images: {
        url: string;
      }[];
    };

    artists: {
      name: string;
    }[];
  };
}