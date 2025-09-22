// utils/jwtHelper.js
import jwt from "jsonwebtoken";
import { Keys } from "../Config/config.js";

 
export const createToken = (payload,res) => {
  try {
    let token =  jwt.sign({payload}, Keys.JWT_SECRET, { expiresIn : "7d"});


res.cookie("token", token, {
  httpOnly: true,
  sameSite: Keys.NODE_ENV === "production" ? "none" : "lax", 
  secure: Keys.NODE_ENV === "production", 
  maxAge: 7 * 24 * 60 * 60 * 1000,
});

 return token;
 
  } catch (error) {
    console.error("Error creating token:", error);
    throw new Error("Could not create token");
  }
};

 
export const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    console.warn("Invalid or expired token");
    return null;
  }
};

 
export const decodeToken = (token) => {
  try {
    return jwt.decode(token);
  } catch (error) {
    console.warn("Error decoding token");
    return null;
  }
};

 

// utils/getValueFromPath.js

export function getValueFromPath(obj, path) {
    // Handle simple dot notation paths like 'vitalsMap.vitals.heart_rate'
    const keys = path.split('.');
    let current = obj;

    for (let key of keys) {
        // Check if the current level is null or undefined before accessing the next key
        if (current === null || current === undefined) {
            return undefined;
        }
        // Use optional chaining to safely access the key
        current = current[key];
    }
    return current;
}

 