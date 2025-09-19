const express = require("express");
require('dotenv').config();

const app = express();

app.get("/", (req, res) => {
    res.send("server is running");
});

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${process.env.PORT}`);
});
