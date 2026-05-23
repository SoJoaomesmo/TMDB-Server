// Bibliotecas
const http = require("http");
const fs = require("fs");
const path = require("path");
// Funções
const { getMedia } = require("./utils/getTmdb");
const { getBlank } = require("./utils/getBlank");
const { getSingle } = require("./utils/getSingle");
// Funções pra páginas
const { mediaList } = require("./pages/mediaList");
const { singleMedia } = require("./pages/singleMedia");

const server = http.createServer(async (request, response) => {
  console.log("Requested URL: " + request.url);
  console.log("Request Method: " + request.method);

  let notFile = request.url == "/favicon.ico";

  if (request.method == "GET") {
    // Retorna esse template se não tem pôster
    if (request.url === "/noposter.jpg") {
      const image = fs.readFileSync(path.join(__dirname, "noposter.jpg"));

      response.writeHead(200, { "Content-Type": "image/jpeg" });
      response.end(image);

      return;
    } else if (request.url === "/style.css") {
      fs.readFile("style.css", (erro, css) => {
        response.writeHead(200, {
          "Content-Type": "text/css",
        });

        response.end(css);
      });

      return;
    } else if (request.url === "/script.js") {
      fs.readFile("script.js", (erro, js) => {
        response.writeHead(200, {
          "Content-Type": "application/javascript",
        });

        response.end(js);
      });

      return;
    }

    try {
      let movie;
      const oneMedia = request.url.split("/").length > 2;

      if (oneMedia) {
        movie = await getSingle(request, response);
      } else if (request.url.trim() == "/") {
        movie = await getBlank(request, response);
      } else {
        movie = await getMedia(request, response);
      }

      console.log(JSON.stringify(movie));

      let html;

      fs.readFile("index.html", "utf8", (erro, page) => {
        if (erro) {
          response.write(erro);
          throw erro;
        } else {
          response.writeHead(200, {
            "Content-Type": "text/html; charset=utf-8",
          });

          html = page;
          html = oneMedia
            ? singleMedia(html, response, movie)
            : mediaList(html, response, movie);

          response.end(html);
        }
      });
    } catch (e) {
      response.end(String(e));
    }
  } else {
    response.writeHead(404, { "Content-Type": "text/plain" });
    response.end("404, Essa página não existe");
  }
});

server.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});
