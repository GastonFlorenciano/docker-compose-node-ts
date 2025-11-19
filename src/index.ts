import express from "express";
import mongoose from "mongoose";
import usuarioRoutes from "./routes/users.routes.js"; // ojo al .js

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://root:example@db:27017/miapp";

mongoose.connect(MONGO_URI)
  .then(() => console.log("✅ Conectado a MongoDB"))
  .catch(err => console.error("❌ Error conectando a MongoDB:", err));

app.use("/users", usuarioRoutes);

app.listen(PORT, () => console.log(`🚀 Servidor escuchando en puerto ${PORT}`));
