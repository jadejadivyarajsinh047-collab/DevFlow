// import mongoose from "mongoose";

// export async function connectDB() {
//   if (!process.env.MONGO_URI)
//     throw new Error("MONGO_URI is missing in server/.env");
//   await mongoose.connect(process.env.MONGO_URI);
//   console.log("MongoDB connected");
// }



import mongoose from "mongoose";

let cachedConnection = null;

export async function connectDB() {
  // Reuse an existing MongoDB connection.
  if (mongoose.connection.readyState === 1) {
    return mongoose.connection;
  }

  // Reuse an in-progress connection.
  if (cachedConnection) {
    return cachedConnection;
  }

  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI environment variable is missing");
  }

  cachedConnection = mongoose
    .connect(process.env.MONGO_URI)
    .then((mongooseInstance) => {
      console.log("MongoDB connected successfully");
      return mongooseInstance.connection;
    })
    .catch((error) => {
      cachedConnection = null;
      console.error("MongoDB connection failed:", error.message);
      throw error;
    });

  return cachedConnection;
}
