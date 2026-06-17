const express = require('express');

const { handleGenerateNewShortURL, handleGetOriginalSite,handleGetAnalytics } = require("../controllers/url");

const router = express.Router();

router.post('/',handleGenerateNewShortURL);
router.get('/:shortId',handleGetOriginalSite);
router.get("/analytics/:shortId",handleGetAnalytics);

module.exports = router;