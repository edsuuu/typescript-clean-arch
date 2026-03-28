export default {
    name: process.env["APP_NAME"] || "api",
    env: process.env["APP_ENV"] || "local",
    key: process.env["APP_KEY"],
    debug: process.env["APP_DEBUG"] === "true",
    url: process.env["APP_URL"] || "http://localhost",
    port: Number(process.env["APP_PORT"]) || 3000,
    locale: process.env["APP_LOCALE"] || "pt_BR",
    timezone: process.env["APP_TIMEZONE"] || "America/Sao_Paulo",
};
