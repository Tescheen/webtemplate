import { resolve } from "path";
import handlebars from "vite-plugin-handlebars";

const componentsFolder = "src/components";
const svgsFolder = "src/components/svg";

export default {
  plugins: [
    handlebars({
      partialDirectory: [resolve(__dirname, componentsFolder), resolve(__dirname, svgsFolder)],
    }),
    {
      name: "reload-partials",
      handleHotUpdate({ file, server }) {
        if (file.endsWith(".html")) {
          server.ws.send({
            type: "full-reload",
            path: "*",
          });
        }
      },
    },
  ],
};
