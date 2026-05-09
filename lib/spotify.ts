const CLIENT_ID =
  process.env.SPOTIFY_CLIENT_ID;

const CLIENT_SECRET =
  process.env.SPOTIFY_CLIENT_SECRET;

const TOKEN_ENDPOINT =
  "https://accounts.spotify.com/api/token";

const PLAYLIST_ENDPOINT =
  "https://api.spotify.com/v1/playlists";

const BASIC = Buffer.from(
  `${CLIENT_ID}:${CLIENT_SECRET}`
).toString("base64");

const getAccessToken = async () => {
  const response = await fetch(
    TOKEN_ENDPOINT,
    {
      method: "POST",

      headers: {
        Authorization: `Basic ${BASIC}`,
        "Content-Type":
          "application/x-www-form-urlencoded",
      },

      body:
        "grant_type=client_credentials",
    }
  );

  const text = await response.text();

  try {
    return JSON.parse(text);
  } catch (error) {
    console.error(
      "Spotify Auth Error:",
      text
    );

    throw new Error(
      "Failed to authenticate with Spotify"
    );
  }
};

export const getPlaylist = async (
  playlistId: string
) => {
  const tokenData =
    await getAccessToken();

  const access_token =
    tokenData.access_token;

  const response = await fetch(
    `${PLAYLIST_ENDPOINT}/${playlistId}`,
    {
      headers: {
        Authorization: `Bearer ${access_token}`,
      },

      next: {
        revalidate: 60,
      },
    }
  );

  const text = await response.text();

  try {
    return JSON.parse(text);
  } catch (error) {
    console.error(
      "Spotify Playlist Error:",
      text
    );

    throw new Error(
      "Failed to fetch Spotify playlist"
    );
  }
};