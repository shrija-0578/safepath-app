const express = require("express");
const cors = require("cors");

const locationsRouter = require("./routes/locations");
const sosRouter = require("./routes/sos");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "NaviSafe API is running." });
});

app.use("/api/locations", locationsRouter);
app.use("/api/sos", sosRouter);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`NaviSafe backend listening on http://localhost:${PORT}`);
});
