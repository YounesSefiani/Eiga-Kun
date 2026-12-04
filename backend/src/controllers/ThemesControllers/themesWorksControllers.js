const tables = require("../../tables");
const fs = require("fs");

// B - BREAD - BROWSE
// E - BREAD - EDIT
const editThemeToWork = async (req, res) => {
    const { id } = req.params;
    const themeToWork = req.body;

    try {
        const editedThemeToWork = await tables.themes_works.editThemeWork(id, themeToWork);
        res.status(200).json(editedThemeToWork);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// A - BREAD - ADD
const linkThemeToWork = async (req, res) => {
    const themeToWork = req.body;
    const { files } = req;

    const themeToWorkDatas = {
        ...themeToWork
    };

    try {
        const linkedThemeToWork = await tables.themes_works.bindThemeToWork(themeToWorkDatas);
        res.status(201).json(linkedThemeToWork);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    editThemeToWork,
    linkThemeToWork
};