const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const connectDB = require("./config/db");

const eventRoutes = require("./routes/eventRoutes");
const registrationRoutes = require("./routes/registrationRoutes");

const app = express();
app.use(cors());
app.use(bodyParser.json());


connectDB();

// Routes
app.use("/api/events", eventRoutes);
app.use("/api/registrations", registrationRoutes);

app.listen(3000, () =>
  console.log("🚀 Server running on http://localhost:3000")
);
