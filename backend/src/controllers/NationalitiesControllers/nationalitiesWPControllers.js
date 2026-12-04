const tables = require("../../tables");

// B - BREAD - BROWSE
// E - BREAD - EDIT
const editNationalityToWorkPersonality = async (req, res) => {
    const { id } = req.params;
    const nationalityToWorkPersonality = req.body;

    try {
        const editedNationalityToWorkPersonality = await tables.nationalities_works_personalities.editNationalityWP(id, nationalityToWorkPersonality);
        res.status(200).json({message : "Nationality linked successfully with the work/personality", id: id, editedNationalityToWorkPersonality });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// A - BREAD - ADD
const linkNationalityToWorkPersonality = async (req, res) => {
    const nationalityToWorkPersonality = req.body;

    const nationalityToWorkPersonalityDatas = {
        ...nationalityToWorkPersonality
    };

    try {
        const linkedNationalityToWorkPersonality = await tables.nationalities_works_personalities.bindNationalityToWorkPersonality(nationalityToWorkPersonalityDatas);
        res.status(201).json({message : "Nationality linked successfully with the work/personality", id: linkedNationalityToWorkPersonality, linkedNationalityToWorkPersonality });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// D - BREAD - DELETE
const unlinkNationalityToWorkPersonality = async (req, res) => {
    const { id } = req.params;
    try {
        await tables.nationalities_wp.deleteNationalityWP(id);
        res.status(200).json({ message: "Nationality unlinked from the work/personality successfully.", id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    editNationalityToWorkPersonality,
    linkNationalityToWorkPersonality,
    unlinkNationalityToWorkPersonality
};