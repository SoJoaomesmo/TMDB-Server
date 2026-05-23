require("dotenv").config();

const token = process.env.TMDB_API_KEY;
async function getMedia(request, response) {
  //
  let searchTerm = request.url.slice(1);
  const nameUrl = `search/multi?query=${searchTerm}`;

  const options = {
    method: "GET",
    headers: { accept: "application/json", Authorization: `Bearer ${token}` },
  };

  try {
    media = await fetch("https://api.themoviedb.org/3/" + nameUrl, options);

    return media.json();
  } catch (e) {
    throw e;
  }
}

module.exports = { getMedia };
