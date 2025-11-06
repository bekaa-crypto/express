const path = require("path");
const { title } = require("process");
const friends = require("../models/friends.model");

function getMessages(req, res) {
    res.render("messages",{
        title:"messages to my friends",
        friend:"eyoab",
    });
 /* const pdfPath = path.join(__dirname, "../public/pdf/certificate.pdf");
 res.sendFile(pdfPath, (err) => {
    if (err) {
      // log error and respond with 500 so client gets a useful message
      console.error("Error sending file:", err);
      if (!res.headersSent) {
        res.status(500).send("Error sending file");
      }
    }
  });*/
  
}
function postMessages(req, res) {
  console.log("bodyyyyyy", req.body);
  res.send("Received POST!");
}
module.exports = {
  getMessages,
  postMessages,
};
