const schemes = require("../data/schemes");

// GET ALL SCHEMES
const getAllSchemes = (req, res) => {
    res.status(200).json(schemes);
};

// GET SCHEME BY ID
const getSchemeById = (req, res) => {
    const id = Number(req.params.id);

    const scheme = schemes.find(item => item.id === id);

    if (!scheme) {
        return res.status(404).json({
            message: "Scheme not found"
        });
    }

    res.status(200).json(scheme);
};

// POST RECOMMENDATION
const getRecommendation = (req, res) => {
    const { occupation } = req.body;

    // Validation
    if (!occupation) {
        return res.status(400).json({
            message: "Occupation is required"
        });
    }

    const recommendation = schemes.find(
        item => item.occupation.toLowerCase() === occupation.toLowerCase()
    );

    if (!recommendation) {
        return res.status(404).json({
            message: "No recommendation found"
        });
    }

    res.status(200).json(recommendation);
};

module.exports = {
    getAllSchemes,
    getSchemeById,
    getRecommendation
};