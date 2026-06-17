const express = require('express');
const bodyparser = require('body-parser');
const db = require('./config/databaseconfig/database');
const movieRoutes = require('./routes/movieroute');

const port = 3000;

db();

const server = express();

server.set("view engine", "ejs");

server.use(bodyparser.urlencoded({ extended: true }));

server.use(express.static("public"));
server.use("/uploads", express.static("uploads"));

server.use("/", movieRoutes);

server.listen(port, (err) => {
    if (err) {
        console.log("err", err);
    } else {
        console.log("server started at", port);
    }
});