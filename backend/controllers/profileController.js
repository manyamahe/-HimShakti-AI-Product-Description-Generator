const profiles = require("../data/profiles");

// GET ALL PROFILES
const getProfiles = (req, res) => {
    res.status(200).json(profiles);
};

// CREATE PROFILE
const createProfile = (req, res) => {
    const { name, occupation, district, age } = req.body;

    if (!name || !occupation || !district || age === undefined) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    const newProfile = {
        id: profiles.length + 1,
        name,
        occupation,
        district,
        age
    };

    profiles.push(newProfile);

    res.status(201).json(newProfile);
};

// UPDATE PROFILE
const updateProfile = (req, res) => {
    const id = Number(req.params.id);

    const profile = profiles.find(p => p.id === id);

    if (!profile) {
        return res.status(404).json({
            message: "Profile not found"
        });
    }

    profile.name = req.body.name ?? profile.name;
    profile.occupation = req.body.occupation ?? profile.occupation;
    profile.district = req.body.district ?? profile.district;
    profile.age = req.body.age ?? profile.age;

    res.status(200).json(profile);
};

// DELETE PROFILE
const deleteProfile = (req, res) => {
    const id = Number(req.params.id);

    const index = profiles.findIndex(p => p.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Profile not found"
        });
    }

    profiles.splice(index, 1);

    res.status(204).send();
};

module.exports = {
    getProfiles,
    createProfile,
    updateProfile,
    deleteProfile
};