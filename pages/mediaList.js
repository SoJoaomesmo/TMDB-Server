function mediaList(html, response, movie) {
  let newHtml = `<main class="container px-6 pb-16">`;

  for (let i = 0; i < movie["results"].length; i++) {
    var current = movie["results"][i];

    // Varia de filme pra ator/série
    let name;
    let type;
    if (current["name"]) {
      name = current["name"];
      type = "person";
    } else if (current["title"]) {
      name = current["title"];
      type = "movie";
    } else if (current["original_name"]) {
      name = current["original_name"];
      type = "tv";
    }

    // Já me aconteceu desse campo ser nulo
    if (current["media_type"]) {
      type = current["media_type"];
    }

    newHtml += "<div>";

    newHtml += name;

    let imageUrl =
      "https://image.tmdb.org/t/p/w500" +
      (current["poster_path"] || current["profile_path"] || "null"); // Varia de pôster pra foto do ator

    imageUrl =
      imageUrl == "https://image.tmdb.org/t/p/w500null"
        ? "noposter.jpg"
        : imageUrl;

    newHtml += `
              <a
                class="flex justify-center"
                href="/${type}/${current["id"]}"
              >
                <img src="${imageUrl}" />
              </a>
            `;
    console.log(`${type}/${current["id"]}`);

    newHtml += `</div>`;

    // Verifica se é o último item
    if (i == movie["results"].length - 1) {
      newHtml += "</a>";
      newHtml += "</div>";
      break;
    } else {
      newHtml += "</a>";
    }
  }

  newHtml += "</main>";

  html = html.replace("{{movie}}", newHtml);

  if (movie["results"].length <= 0) {
    html +=
      "<div class='flex bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-md font-bold'>O termo digitado não foi encontrado!</div>";
  }

  return html;
}

module.exports = { mediaList };
