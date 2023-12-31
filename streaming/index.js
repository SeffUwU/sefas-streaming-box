const CPU_OVERRIDE = 4;
const PORT = 8000;
const BASE_FOLDER = "C:/shared/videos";
const host = "sefa.fun";
const hostLink = "sefa.fun/api";
const pass = "PNTXAFaWGhygA3AtNWFTHzBXmnJHd4Rx";
const fs = require("fs");

const certOptions = {
  cert: fs.readFileSync(`C:/Certbot/live/${host}/fullchain.pem`, "utf-8"),
  key: fs.readFileSync(`C:/Certbot/live/${host}/privkey.pem`, "utf-8"),
};
const fastify = require("fastify")({
  logger: false,
  https: { ...certOptions, allowHTTP1: true },
  http2: true,
});
const fsPromise = require("fs/promises");
const cluster = require("cluster");
const CPUS = require("os").cpus().length;

const SSL = certOptions.cert && certOptions.key;
if (cluster.isPrimary) {
  console.log(
    `Primary ${process.pid} is running ${SSL ? "(SSL)" : "(NO SSL)"}`
  );

  for (let i = 0; i < (CPU_OVERRIDE || Math.ceil(CPUS / 2)); i++) {
    cluster.fork();
  }

  cluster.on("exit", (worker) => {
    console.log(`worker ${worker.process.pid} died`);
    console.log("Let's fork another worker!");
    cluster.fork();
  });
} else {
  fastify.get("/", (_, reply) => {
    console.log("test", new Date());
    reply.send("NO CONTENT");
  });

  fastify.get("/list-view", async (req, res) => {
    const password = req.query?.p;
    if (password !== pass) {
      return reply.send("NO CONTENT");
    }
    const read = await fsPromise.readdir(`${BASE_FOLDER}`);
    const links = read.map((item) => {
      if (!item.endsWith(".mp4")) {
        return null;
      }
      const filePath = item.replace(/.mp4/, "");
      const link = SSL
        ? `https://${hostLink || host}/v/${filePath}`
        : `http://${hostLink || host}/v/${filePath}`;
      return `<a onClick="(function(){ navigator.clipboard.writeText('${link}')})()">${filePath}</a>`;
    });
    res.status(200);
    res.type("text/html");
    res.send(
      [
        `<style>
                body,
                html {
                    max-width: 100%;
                    margin: 0;
                    overflow-x: hidden;
                    background-color: #4B5563; 
                }
                h1 {
                  color: #F9FAFB;
                }
                a {
                    padding: 1rem;
                    width: calc(100% - 1rem);
                    font-size: 1.5rem;
                    line-height: 2rem;
                    color: #F9FAFB;
                    background-color: #111827;
                    margin-bottom: 1rem;
                    color: white;
                    user-select: none;
                }
                a:hover {
                    cursor: pointer;
                    background-color: #9ca3af;
                }
                a:active {
                    background-color: #93C5FD;
                }
              </style>`,
        "<h1>FILE LIST:</h1>",
        "<div style='display: flex; flex-direction: column; max-width: 100%'>",
        ...links.filter(Boolean),
        "</div>",
      ].join("")
    );
  });
  const getNHeadHandler = async (request, reply) => {
    const BASE_FOLDER = this.configService.getOrThrow("PUBLIC_FOLDER_LOCATION");
    const options = {};
    const sanitizedFilePath = normalize(decodeURIComponent(request.url))
      .replace("\\stream\\", "")
      .replace(/^(\.\.(\/|\\|$))+/, "")
      .replace(/\/..\//g, "/");
    const filePath = `${BASE_FOLDER}/${sanitizedFilePath}`;
    const range = request.headers.range;

    let start, end;

    if (range) {
      const bytesPrefix = "bytes=";
      if (range.startsWith(bytesPrefix)) {
        const bytesRange = range.substring(bytesPrefix.length);
        const parts = bytesRange.split("-");
        if (parts.length === 2) {
          const rangeStart = parts[0] && parts[0].trim();
          if (rangeStart && rangeStart.length > 0) {
            options.start = start = parseInt(rangeStart);
          }
          const rangeEnd = parts[1] && parts[1].trim();
          if (rangeEnd && rangeEnd.length > 0) {
            options.end = end = parseInt(rangeEnd);
          }
        }
      }
    }

    reply.header("Content-Type", "video/mp4");

    const stat = await this.fileService.statFile(filePath).catch(() => {
      return null;
    });

    if (!stat) {
      console.error(`File stat error for ${filePath}.`);
      return reply.code(404).send();
    }

    let contentLength = stat.size;

    if (request.raw.method === "HEAD") {
      return reply
        .code(200)
        .header("Accept-Ranges", "bytes")
        .header("Content-Length", contentLength)
        .send();
    } else {
      let retrievedLength;
      if (start !== undefined && end !== undefined) {
        retrievedLength = end + 1 - start;
      } else if (start !== undefined) {
        retrievedLength = contentLength - start;
      } else if (end !== undefined) {
        retrievedLength = end + 1;
      } else {
        retrievedLength = contentLength;
      }

      reply
        .code(start !== undefined || end !== undefined ? 206 : 200)
        .header("Content-Length", retrievedLength);

      if (range !== undefined) {
        reply
          .header(
            "Content-Range",
            `bytes ${start || 0}-${end || contentLength - 1}/${contentLength}`
          )
          .header("Accept-Ranges", "bytes");
      }

      const fileStream = this.fileService.createReadStream(filePath, {
        start,
        end,
      });

      fileStream.on("error", (error) => {
        console.log(`Error reading file ${filePath}.`);
        console.log(error);
        reply.code(500).send();
      });

      return reply.send(fileStream);
    }
  };
  fastify.head("/v/:filePath", getNHeadHandler);
  fastify.get("/v/:filePath", getNHeadHandler);

  fastify.listen({ port: PORT }, () => {
    console.log(
      `Worker has started |${process.pid.toString().padStart(8, " ")} |`
    );
  });
}
