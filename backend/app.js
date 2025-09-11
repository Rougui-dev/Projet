const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const { notFound, errorHandler } = require("./middlewares/errorHandler");
const authRoutes = require("./routes/authRoutes");
const agentRoutes = require("./routes/agentRoutes");
const boutiqueRoutes = require("./routes/boutiqueRoutes");
const clientRoutes = require("./routes/clientRoutes");
const commandeRoutes = require("./routes/commandeRoutes");
const comptabiliteRoutes = require("./routes/comptabiliteroutes");
const creationRoutes = require("./routes/creationRoutes");
const parametreRoutes = require("./routes/parametreRoutes");
const stockRoutes = require("./routes/stockRoutes");
const path = require("path");

// Load env vars
dotenv.config();

// Connect to database
connectDB();

const app = express();

// CORS
app.use(cors());

// Body parser
app.use(express.json());

// === Servir le dossier uploads en statique ===
app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// Mount routers
app.use("/api/auth", authRoutes);
app.use("/api/agents", agentRoutes);
app.use("/api/boutiques", boutiqueRoutes);
app.use("/api/clients", clientRoutes);
app.use("/api/commandes", commandeRoutes);
app.use("/api/comptabilite", comptabiliteRoutes);
app.use("/api/creations", creationRoutes);
app.use("/api/parametres", parametreRoutes);
app.use("/api/stocks", stockRoutes);

// 404 and error handler
app.use(notFound);
app.use(errorHandler);

module.exports = app;
