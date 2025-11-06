const friends = require("../models/friends.model");

function postFriends(req, res) {
  if (!req.body.name) {
    return res.status(400).json({
      error: "missing friend name",
    });
  }
  const newFriend = {
    id: friends.length + 1,
    name: req.body.name,
  };

  friends.push(newFriend);

  res.status(201).json(newFriend);
};
function getFriends(req, res) {
  res.json(friends);
}
function getFriend(req, res)  {
  const id = Number(req.params.id);
  const friend = friends.find((f) => f.id === id);
  if (friend) {
    res.status(200).json(friend);
  } else {
    res.status(404).json({ error: "Friend not found" });
  }
}

module.exports = {
  postFriends,
  getFriends,
  getFriend
};