function singleMedia(html, response, movie) {
  let newHtml = "";

  // Se não houver o filme
  if (movie["success"] === false) {
    newHtml +=
      "<div class='flex bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded max-w-md font-bold'>O termo digitado não foi encontrado!</div>";

    html = html.replace("{{movie}}", newHtml);

    return html;
  }

  // Varia de filme pra ator/série
  let name;
  let type;
  if (movie["name"] && !movie["status"]) {
    name = movie["name"];
    type = "person";
  } else if (movie["title"]) {
    name = movie["title"];
    type = "movie";
  } else if (movie["original_name"]) {
    name = movie["original_name"];
    type = "tv";
  }

  // Já me aconteceu desse campo ser nulo
  if (movie["media_type"]) {
    type = movie["media_type"];
  }

  let imageUrl =
    "https://image.tmdb.org/t/p/original" +
    (movie["backdrop_path"] ||
      movie["poster_path"] ||
      movie["profile_path"] ||
      "null");

  imageUrl =
    imageUrl == "https://image.tmdb.org/t/p/originalnull"
      ? "../noposter.jpg"
      : imageUrl;

  const posterUrl =
    movie["poster_path"] || movie["profile_path"]
      ? "https://image.tmdb.org/t/p/w500" +
        (movie["poster_path"] || movie["profile_path"])
      : "../noposter.jpg";

  const title =
    movie["title"] || movie["name"] || movie["original_name"] || "Sem título";

  const isPerson = type === "person";
  const isTV = type === "tv";
  const isMovie = type === "movie";

  newHtml += `
<div class="min-h-screen bg-zinc-950 text-white rounded-t-3xl">

  <!-- HERO -->
  <div class="relative min-h-[75vh] overflow-hidden rounded-t-3xl">

    <img
      src="${imageUrl}"
      class="absolute inset-0 w-full h-full object-cover rounded-t-3xl"
    />

    <div class="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/85 to-black/40"></div>

    <div class="relative z-10 max-w-7xl mx-auto px-6 py-16 h-full flex items-end">

      <div class="flex flex-col lg:flex-row gap-10 items-end w-full">

        <!-- POSTER -->
        <img
          src="${posterUrl}"
          class="w-72 rounded-2xl shadow-2xl border border-zinc-700"
        />

        <!-- INFO -->
        <div class="flex-1">

          <div class="mb-4">
            <span class="bg-blue-600 px-4 py-2 rounded-full text-sm font-bold uppercase">
              ${isMovie ? "Filme" : isTV ? "Série" : "Pessoa"}
            </span>
          </div>

          <h1 class="text-5xl md:text-6xl font-black mb-4 leading-tight">
            ${title}
          </h1>

          ${
            movie["tagline"]
              ? `
            <p class="italic text-zinc-300 text-xl mb-6">
              ${movie["tagline"]}
            </p>
          `
              : ""
          }

          <!-- BADGES -->
          <div class="flex flex-wrap gap-3 mb-8">

            ${
              movie["release_date"]
                ? `
              <div class="bg-zinc-800 px-4 py-2 rounded-full text-sm">
                📅 ${movie["release_date"]}
              </div>
            `
                : ""
            }

            ${
              movie["first_air_date"]
                ? `
              <div class="bg-zinc-800 px-4 py-2 rounded-full text-sm">
                📺 ${movie["first_air_date"]}
              </div>
            `
                : ""
            }

            ${
              movie["birthday"]
                ? `
              <div class="bg-zinc-800 px-4 py-2 rounded-full text-sm">
                🎂 ${movie["birthday"]}
              </div>
            `
                : ""
            }

            ${
              movie["runtime"]
                ? `
              <div class="bg-zinc-800 px-4 py-2 rounded-full text-sm">
                ⏱️ ${movie["runtime"]} min
              </div>
            `
                : ""
            }

            ${
              movie["episode_run_time"]?.length
                ? `
              <div class="bg-zinc-800 px-4 py-2 rounded-full text-sm">
                ⏱️ ${movie["episode_run_time"][0]} min/ep
              </div>
            `
                : ""
            }

            ${
              movie["vote_average"]
                ? `
              <div class="bg-yellow-500 text-black font-bold px-4 py-2 rounded-full text-sm">
                ⭐ ${movie["vote_average"].toFixed(1)}
              </div>
            `
                : ""
            }

            ${
              movie["status"]
                ? `
              <div class="bg-green-700 px-4 py-2 rounded-full text-sm">
                ${movie["status"]}
              </div>
            `
                : ""
            }

          </div>

          ${
            movie["overview"] || movie["biography"]
              ? `
            <div class="max-w-4xl">
              <h2 class="text-2xl font-bold mb-3">
                ${isPerson ? "Biografia" : "Sinopse"}
              </h2>

              <p class="text-zinc-300 leading-8 text-lg whitespace-pre-line">
                ${movie["overview"] || movie["biography"]}
              </p>
            </div>
          `
              : ""
          }

        </div>
      </div>
    </div>
  </div>

  <!-- DETAILS -->
  <div class="max-w-7xl mx-auto px-6 py-12">

    <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">

      ${
        movie["genres"]?.length
          ? `
        <div class="bg-zinc-900 rounded-2xl p-6">
          <h3 class="text-xl font-bold mb-4">🎭 Gêneros</h3>

          <div class="flex flex-wrap gap-2">
            ${movie["genres"]
              .map(
                (g) => `
              <span class="bg-zinc-800 px-3 py-1 rounded-full text-sm">
                ${g.name}
              </span>
            `,
              )
              .join("")}
          </div>
        </div>
      `
          : ""
      }

      ${
        movie["networks"]?.length
          ? `
        <div class="bg-zinc-900 rounded-2xl p-6">
          <h3 class="text-xl font-bold mb-4">📡 Networks</h3>

          <div class="space-y-2">
            ${movie["networks"]
              .map(
                (n) => `
              <div class="text-zinc-300">
                ${n.name}
              </div>
            `,
              )
              .join("")}
          </div>
        </div>
      `
          : ""
      }

      ${
        movie["production_companies"]?.length
          ? `
        <div class="bg-zinc-900 rounded-2xl p-6">
          <h3 class="text-xl font-bold mb-4">🏢 Produção</h3>

          <div class="space-y-2">
            ${movie["production_companies"]
              .map(
                (c) => `
              <div class="text-zinc-300">
                ${c.name}
              </div>
            `,
              )
              .join("")}
          </div>
        </div>
      `
          : ""
      }

      <!-- INFO -->
      <div class="bg-zinc-900 rounded-2xl p-6">

        <h3 class="text-xl font-bold mb-4">
          📊 Informações
        </h3>

        <div class="space-y-3 text-zinc-300">

          ${
            movie["known_for_department"]
              ? `
            <div>
              <span class="font-bold text-white">
                Departamento:
              </span>
              ${movie["known_for_department"]}
            </div>
          `
              : ""
          }

          ${
            movie["place_of_birth"]
              ? `
            <div>
              <span class="font-bold text-white">
                Nascimento:
              </span>
              ${movie["place_of_birth"]}
            </div>
          `
              : ""
          }

          ${
            movie["number_of_seasons"]
              ? `
            <div>
              <span class="font-bold text-white">
                Temporadas:
              </span>
              ${movie["number_of_seasons"]}
            </div>
          `
              : ""
          }

          ${
            movie["number_of_episodes"]
              ? `
            <div>
              <span class="font-bold text-white">
                Episódios:
              </span>
              ${movie["number_of_episodes"]}
            </div>
          `
              : ""
          }

          ${
            movie["budget"]
              ? `
            <div>
              <span class="font-bold text-white">
                Orçamento:
              </span>
              $ ${movie["budget"].toLocaleString()}
            </div>
          `
              : ""
          }

          ${
            movie["revenue"]
              ? `
            <div>
              <span class="font-bold text-white">
                Receita:
              </span>
              $ ${movie["revenue"].toLocaleString()}
            </div>
          `
              : ""
          }

          ${
            movie["popularity"]
              ? `
            <div>
              <span class="font-bold text-white">
                Popularidade:
              </span>
              ${movie["popularity"]}
            </div>
          `
              : ""
          }

          ${
            movie["vote_count"]
              ? `
            <div>
              <span class="font-bold text-white">
                Votos:
              </span>
              ${movie["vote_count"]}
            </div>
          `
              : ""
          }

          ${
            movie["original_language"]
              ? `
            <div>
              <span class="font-bold text-white">
                Idioma:
              </span>
              ${movie["original_language"].toUpperCase()}
            </div>
          `
              : ""
          }

        </div>
      </div>

    </div>

    ${
      movie["homepage"]
        ? `
      <div class="mt-10">
        <a
          href="${movie["homepage"]}"
          target="_blank"
          class="inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 transition px-6 py-4 rounded-xl font-bold text-lg"
        >
          🌐 Site Oficial
        </a>
      </div>
    `
        : ""
    }

  </div>
</div>
`;
  console.log(`${type}/${movie["id"]}`);

  html = html.replace("{{movie}}", newHtml);

  return html;
}

module.exports = { singleMedia };
