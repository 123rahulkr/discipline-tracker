import jwt from "jsonwebtoken";
import User from "../models/User.js";

const protect = async (req, res, next) => {
  let token;

  // Check if Authorization header exists and starts with "Bearer"
  if (req.headers.authorization?.startsWith("Bearer")) {
    try {
      // Pull token out from "Bearer <token>"
      token = req.headers.authorization.split(" ")[1];

      // Verify token using your secret key
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find user from token's id, attach to request (minus password)
      req.user = await User.findById(decoded.id).select("-password");

      next(); // everything ok, continue to the route
    } catch (error) {
      return res.status(401).json({ message: "Not authorized, invalid token" });
    }
  }

  if (!token) {
    return res
      .status(401)
      .json({ message: "Not authorized, no token provided" });
  }
};

export default protect;
