// require("dotenv").config();

// const express = require("express");
// const cors = require("cors");

// const app = express();

// app.use(cors());
// app.use(express.json());

// const schemeRoutes = require("./routes/schemes");

// app.use("/api/schemes", schemeRoutes);

// app.get("/", (req, res) => {
//     res.json({
//         message: "Welcome to HimShakti Backend API"
//     });
// });

// const PORT = process.env.PORT || 5000;

// app.listen(PORT, () => {
//     console.log(`Server running on http://localhost:${PORT}`);
// });
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const schemeRoutes = require("./routes/schemes");
const profileRoutes = require("./routes/profile");
const errorHandler = require("./middleware/errorHandler");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "Welcome to HimShakti Backend API"
    });
});

app.use("/api/schemes", schemeRoutes);
app.use("/api/profile", profileRoutes);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});