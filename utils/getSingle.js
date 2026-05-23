require("dotenv").config();

const token = process.env.TMDB_API_KEY;
async function getSingle(request, response) {
  //
  let searchTerm = request.url.slice(1);

  const options = {
    method: "GET",
    headers: { accept: "application/json", Authorization: `Bearer ${token}` },
  };

  try {
    media = await fetch("https://api.themoviedb.org/3/" + searchTerm, options);

    return media.json();
  } catch (e) {
    throw e;
  }
}

module.exports = { getSingle };
