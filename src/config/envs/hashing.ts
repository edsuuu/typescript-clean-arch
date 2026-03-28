export default {
    bcrypt: {
        rounds: Number(process.env["BCRYPT_ROUNDS"]) || 12,
    },
};
