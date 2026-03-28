import { env } from "./config/env.js";

console.log("Hello, World!");
console.log("App Name:", env.app.name);
console.log("DB Host:", env.database.host);
