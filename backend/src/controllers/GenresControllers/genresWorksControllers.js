const tables = require("../../tables");
const fs = require("fs");

// B - BREAD - BROWSE
// E - BREAD - EDIT
const editGenreToWork = async (req, res) => {
    const { id } = req.params;
    const genreToWork = req.body;

    try {
        const editedGenreToWork = await tables.genres_works.editGenreWork(id, genreToWork);
        res.status(200).json(editedGenreToWork);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// A - BREAD - ADD
const linkGenreToWork = async (req, res) => {
    const genreToWork = req.body;
    const { files } = req;

    const genreToWorkDatas = {
        ...genreToWork
    };

    try {
        const linkedGenreToWork = await tables.genres_works.bindGenreToWork(genreToWorkDatas);
        res.status(201).json(linkedGenreToWork);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// D - BREAD - DELETE
const unlinkGenreToWork = async (req, res) => {
    const { id } = req.params;
    try {
        await tables.genres_works.unbindGenreToWork(id);
        res.status(200).json({ message: "Genre unlinked from work successfully.", id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    editGenreToWork,
    linkGenreToWork,
    unlinkGenreToWork
};