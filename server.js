const express = require("express");
const Path = require("path");

const friendsRouter = require("./routes/friends.router");
const messagesRouter = require("./routes/messages.router");

const app = express();

app.set("view engine", "hbs");
app.set("views", Path.join(__dirname, "views")); 

const port = 3000;

// Middleware to parse request body
app.use((req, res, next) => {
  const start = Date.now();

  next();
  const delta = Date.now() - start;
  console.log(`${req.method} ${req.baseUrl}  ${req.url}Time: ${delta}ms`);
});
app.use ("/site", express.static(Path.join(__dirname, "public")));
app.use(express.json());

app.get("/", (req, res) => {
  res.render("index", { 
    title: "my certificate", 
    caption: "my 1st programing certificate", });
});
app.use("/friends", friendsRouter); 
app.use("/messages", messagesRouter);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}!`);
});
