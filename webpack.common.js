const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = {
    entry: {
        app: "./src/app/index.tsx",
        "apps/encounters": "./src/apps/encounters/index.ts",
        "apps/calendar": "./src/apps/calendar/index.tsx",
        "apps/token-maker": "./src/apps/token-maker/index.ts",
    },
    module: {
        rules: [
            { test: /\.(sa|sc|c)ss$/, use: ["css-loader", "sass-loader"] },
            { test: /\.tsx?$/, use: "ts-loader", exclude: /node_modules/ },
            { test: /\.js$/, enforce: "pre", use: "source-map-loader" },
        ],
    },
    output: {
        filename: "[name]/index.js",
        path: path.resolve(__dirname, "dist"),
        clean: true,
    },
    plugins: [
        new HtmlWebpackPlugin({
            template: "./src/apps/encounters/index.ejs",
            filename: "apps/encounters/index.html",
            chunks: ["apps/encounters"],
        }),
        new HtmlWebpackPlugin({
            template: "./src/app/index.html",
            filename: "index.html",
            chunks: ["app"],
        }),
        new HtmlWebpackPlugin({
            template: "./src/apps/calendar/index.html",
            filename: "apps/calendar/index.html",
            chunks: ["apps/calendar"],
        }),
        new HtmlWebpackPlugin({
            template: "./src/apps/token-maker/index.html",
            filename: "apps/token-maker/index.html",
            chunks: ["apps/token-maker"],
        }),
        ...[
            ["fantasy-calendar", "../apps/calendar/"],
            ["encounter-difficulty-calculator", "../apps/encounters/"],
            ["map-drawing-tool", "https://ruslan-sh.github.io/ttprg-map-editor/"],
            ["apps/map-editor", "https://ruslan-sh.github.io/ttprg-map-editor/"],
        ].map(
            ([previousPath, target]) =>
                new HtmlWebpackPlugin({
                    template: "./src/app/redirect.ejs",
                    filename: `${previousPath}/index.html`,
                    target,
                    chunks: [],
                }),
        ),
    ],
    resolve: {
        extensions: [".ts", ".tsx", ".js"],
    },
};
