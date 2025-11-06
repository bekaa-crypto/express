const express = require("express");

const friendController = require("../controllers/friends.controller");

const friendsRouter = express.Router();
friendsRouter.use(
    (req, res, next) => {
        console.log("Request IP:", req.ip);
        next();
    }
);

friendsRouter.post("/", friendController.postFriends);
friendsRouter.get("/", friendController.getFriends);
friendsRouter.get("/:id", friendController.getFriend);

module.exports = friendsRouter;
 