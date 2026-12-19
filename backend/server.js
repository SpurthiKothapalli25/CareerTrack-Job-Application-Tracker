const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const applicationRoutes = require("./routes/applicationRoutes");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.send("CareerTrack Backend is running!");
});

// Application API routes
app.use("/api/applications", applicationRoutes);

const PORT = process.env.PORT || 5000;

async function startServer() {
    try {
        const mongoServer = await MongoMemoryServer.create({
            instance: {
                startupTimeoutMS: 60000
            }
        });

        const mongoUri = mongoServer.getUri();

        await mongoose.connect(mongoUri);

        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.error("Server startup failed:", error.message);
    }
}

startServer();
