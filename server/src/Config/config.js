import dotenv from "dotenv";
dotenv.config()

export const Keys = {
    JWT_SECRET : process.env.JWT_SECRET,
    PORT : process.env.PORT,
    NODE_ENV : process.env.NODE_ENV
}