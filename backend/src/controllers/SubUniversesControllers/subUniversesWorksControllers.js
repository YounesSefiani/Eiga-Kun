const tables = require("../../tables");
const fs = require("fs");

// B - BREAD - BROWSE
// E - BREAD - EDIT
const editSubUniverseToWork = async (req, res) => {
    const { id } = req.params;
    const subUniverseToWork = req.body;

    try {
        const editedSubUniverseToWork = await tables.subUniverse_works.editSubUniverseWork(id, subUniverseToWork);
        res.status(200).json({ message: "Movie/serie linked successfully with the sub-universe.", id: id, editedSubUniverseToWork });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// A - BREAD - ADD
const linkSubUniverseToWork = async (req, res) => {
    const subUniverseToWork = req.body;
    const { files } = req;

    const subUniverseToWorkDatas = {
        ...subUniverseToWork
    };

    try {
        const linkedSubUniverseToWork = await tables.subUniverse_works.bindSubUniverseToWork(subUniverseToWorkDatas);
        res.status(201).json(linkedSubUniverseToWork);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// D - BREAD - DELETE
const unlinkSubUniverseToWork = async (req, res) => {
    const { id } = req.params;
    try {
        await tables.subUniverse_works.unbindSubUniverseToWork(id);
        res.status(200).json({ message: "Movie/serie unlinked successfully from the sub-universe.", id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    editSubUniverseToWork,
    linkSubUniverseToWork,
    unlinkSubUniverseToWork
};