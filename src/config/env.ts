import dotenv from "dotenv";

import app from "./envs/app.js";
import auth from "./envs/auth.js";
import database from "./envs/database.js";
import hashing from "./envs/hashing.js";

dotenv.config();

class Env {
    public app = app;
    public auth = auth;
    public database = database;
    public hashing = hashing;
}

export const env = new Env();
