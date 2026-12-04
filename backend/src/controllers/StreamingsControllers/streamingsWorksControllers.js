const tables = require("../../tables");
const fs = require("fs");

// B - BREAD - BROWSE
// E - BREAD - EDIT
const editStreamingToWork = async (req, res) => {
    const { id } = req.params;
    const streamingToWork = req.body;

    try {
        const editedStreamingToWork = await tables.streaming_works.editStreamingWork(id, streamingToWork);
        res.status(200).json({message : "Movie/serie linked successfully with the streaming platform", id: id, editedStreamingToWork });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// A - BREAD - ADD
const linkStreamingToWork = async (req, res) => {
    const streamingToWork = req.body;

    const streamingToWorkDatas = {
        ...streamingToWork
    };

    try {
        const linkedStreamingToWork = await tables.streaming_works.bindStreamingToWork(streamingToWorkDatas);
        res.status(201).json({message : "Movie/serie linked successfully with the streaming platform", id: linkedStreamingToWork, linkedStreamingToWork });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
// D - BREAD - DELETE
const unlinkStreamingToWork = async (req, res) => {
    const { id } = req.params;
    try {
        await tables.streaming_works.unbindStreamingToWork(id);
        res.status(200).json({ message: "Movie/serie unlinked from streaming platform successfully.", id });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

module.exports = {
    editStreamingToWork,
    linkStreamingToWork,
    unlinkStreamingToWork
};