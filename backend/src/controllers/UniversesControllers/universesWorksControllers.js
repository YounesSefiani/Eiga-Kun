const tables = require("../../tables");
const fs = require("fs");

// B - BREAD - BROWSE
// E - BREAD - EDIT
const editUniverseToWork = async (req, res) => {
    const { id } = req.params;
    const universeToWork = req.body;

    try {
        const editedUniverseToWork = await tables.universe_works.editUniverseWork(id, universeToWork);
        res.status(200).json(editedUniverseToWork);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// A - BREAD - ADD
const linkUniverseToWork = async (req, res) => {
    const universeToWork = req.body;
    const { files } = req;

    const universeToWorkDatas = {
        ...universeToWork
    };

    try {
        const linkedUniverseToWork = await tables.universe_works.bindUniverseToWork(universeToWorkDatas);
        res.status(201).json(linkedUniverseToWork);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    editUniverseToWork,
    linkUniverseToWork
};