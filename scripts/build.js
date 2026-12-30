const fs = require("fs");
const esbuild = require("esbuild");

fs.mkdirSync("dist", { recursive: true });
fs.copyFileSync("public/index.html", "dist/index.html");

esbuild.buildSync({
  entryPoints: ["public/app.js"],
  bundle: true,
  outfile: "dist/app.js",
});

console.log("Build successful!");
