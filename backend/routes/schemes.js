const express = require("express");

const router = express.Router();

const {

    getAllSchemes,

    getSchemeById,

    getRecommendation

} = require("../controllers/schemesController");

// GET ALL
router.get("/", getAllSchemes);

// GET BY ID
router.get("/:id", getSchemeById);

// POST RECOMMENDATION
router.post("/recommendation", getRecommendation);

module.exports = router;
