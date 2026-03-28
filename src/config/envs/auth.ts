export default {
    jwt_secret: process.env["JWT_SECRET"] || "secret",
    jwt_expires_in: process.env["JWT_EXPIRES_IN"] || "1d",
};
