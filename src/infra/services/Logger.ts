import path from "node:path";
import winston from "winston";
import DailyRotateFile from "winston-daily-rotate-file";

const logDir = "logs";

export const logger = winston.createLogger({
    level: "info",
    format: winston.format.combine(
        winston.format.timestamp({ format: "YYYY-MM-DD HH:mm:ss" }),
        winston.format.errors({ stack: true }),
        winston.format.json(),
    ),
    defaultMeta: { service: "api-multi-tenant" },
    transports: [
        new DailyRotateFile({
            filename: path.join(logDir, "error-%DATE%.log"),
            datePattern: "YYYY-MM-DD",
            level: "error",
            maxFiles: "14d",
        }),
        new DailyRotateFile({
            filename: path.join(logDir, "combined-%DATE%.log"),
            datePattern: "YYYY-MM-DD",
            maxFiles: "14d",
        }),
    ],
});

if (process.env["NODE_ENV"] !== "production") {
    logger.add(
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.colorize(),
                winston.format.simple(),
                winston.format.printf(
                    ({ timestamp, level, message, stack }) => {
                        return `[${timestamp}] ${level}: ${message}${stack ? `\n${stack}` : ""}`;
                    },
                ),
            ),
        }),
    );
}

export default logger;
