import express, { Express } from "express";
import authRoutes from "./routes/authRoutes";
import artistRoutes from "./routes/artistRoutes";
import eventRoutes from "./routes/eventRoutes";
import registrationRoutes from "./routes/registrationRoutes";
import setupSwagger from "./config/swagger";

// Initialize Express application
const app: Express = express();

app.use(express.json());

// Swagger documentation route
setupSwagger(app);

app.get("/", (req, res) => {
    res.send("Music Event & Concert Management API");
});

app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/events", eventRoutes);
app.use("/api/v1/artists", artistRoutes);
app.use("/api/v1/registrations", registrationRoutes);

export default app;