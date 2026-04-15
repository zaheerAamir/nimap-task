import express from "express";
import routes from "./src/routes.js";
import cors from "cors";

const PORT = 8080;
const app = express();

app.use(express.json());
app.use(cors({ origin: "*" }))

app.listen(PORT, () => {
  routes(app);
  console.log(`Server running on port: ${PORT}`);
})
