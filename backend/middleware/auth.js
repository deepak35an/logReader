// middleware/auth.js
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const auth = async (req, res, next) => {
  try {
    // Accept both lowercase and uppercase headers
    const authHeader = req.headers.authorization || req.headers.Authorization;

    // Handle no header
    if (!authHeader) {
      return res.status(401).json({ msg: "Access Denied: No token provided." });
    }

    // Support both "Bearer <token>" and "<token>"
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    if (!token) {
      return res.status(401).json({ msg: "Access Denied: No token provided." });
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Fetch user
    const user = await User.findById(decoded.userId).select("-password");
    if (!user) {
      return res.status(401).json({ msg: "Access Denied: User not found." });
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return res.status(401).json({ msg: "Session expired. Please log in again." });
    }
    return res.status(401).json({ msg: "Invalid token." });
  }
};

export default auth;
