const express = require("express");
const loadRoutes = require("./src/routeManager");

const app = express();
app.use(express.json());

loadRoutes(app);

app.listen(3000, () => {
  console.log("Server running on port 3000");
});






