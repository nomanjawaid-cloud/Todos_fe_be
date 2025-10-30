// import jwt from "jsonwebtoken";

// export const authenticateMiddleware = (req, res, next) => {
//   const authHeader = req.headers["authorization"];



// // changing
//   console.log("Authorization Header:", authHeader);
//   console.log("Extracted Token:", token);


//   const token = authHeader && authHeader.split(" ")[1];
//   if (!token) return res.status(401).json({ message: "Not authenticated" });

//   try {
//     const payload = jwt.verify(token, process.env.JWT_SECRET || "your-secret-key");
//     req.userId = payload.id;
//     next();
//   } catch (err) {
//     console.log("this is the error",err)
//     return res.status(401).json({ message: "Invalid token" });
//   }
// };




