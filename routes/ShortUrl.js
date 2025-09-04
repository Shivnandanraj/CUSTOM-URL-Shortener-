const express = require("express")

const router = express.Router();

const {handleGenerateNewShortURL} = require("../controllers/CreateUrl.js")

router.post('/',handleGenerateNewShortURL)

module.exports = router