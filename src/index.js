import express from "express";

const app = express();
const PORT = 8000;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Server is running" });
});

app.listen(PORT, (error) => {
  if (error) throw error;
  console.log(`Server listening at http://localhost:${PORT}`);
});
