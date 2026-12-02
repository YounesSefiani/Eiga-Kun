const tables = require("../tables");
const fs = require("fs");

// B - BREAD - BROWSE
const browseStreamings = async (req, res) => {
  try {
    const streamings = await tables.streamings.readStreamings();
    res.status(200).json(streamings);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// R - BREAD - READ
const readStreaming = async (req, res) => {
  const streaming = await tables.streamings.readStreamingById(req.params.id);
  if (!streaming) {
    return res.status(404).json({ error: "Streaming introuvable" });
  }
  res.status(200).json(streaming);
};

const readFullStreaming = async (req, res) => {
    const streaming = await tables.streamings.readStreamingById(req.params.id);
    if (!streaming) {
      return res.status(404).json({ error: "Streaming introuvable" });
    }

    const movies = await tables.streamings.readMoviesByStreaming(req.params.id);
    const series = await tables.streamings.readSeriesByStreaming(req.params.id);

    streaming.movies = movies;
    streaming.series = series;
    res.status(200).json(streaming);
};

// E - BREAD - EDIT
const editStreaming = async (req, res) => {
  try {
    const { id } = req.params;
    const updateStreaming = req.body;
    const { files } = req;

    const streaming = await tables.streamings.readStreamingById(id);

    const updatedStreamingDatas = {
      streaming_name:
        updateStreaming.streaming_name || streaming.streaming_name,
      streaming_image:
        files?.streaming_image?.[0]?.filename ||
        updateStreaming.streaming_image ||
        streaming.streaming_image ||
        null,
      streaming_icon:
        files?.streaming_icon?.[0]?.filename ||
        updateStreaming.streaming_icon ||
        streaming.streaming_icon ||
        null,
    };

    await tables.streamings.updateStreaming(id, updatedStreamingDatas);
    res.status(200).json({
      message: "La plate-forme de streaming a été mise à jour avec succès.",
      id,
      updatedStreamingDatas,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
// A - BREAD - ADD
const addStreaming = async (req, res, next) => {
  const streaming = req.body;
  const { files } = req;

  const streamingDatas = {
    ...streaming,
    streaming_image:
      files?.streaming_image?.[0]?.filename ||
      streaming.streaming_image ||
      null,
    streaming_icon:
      files?.streaming_icon?.[0]?.filename || streaming.streaming_icon || null,
  };

  try {
    const createdStreaming =
      await tables.streamings.createStreaming(streamingDatas);
    res.status(201).json({
      message: "La plate-forme de streaming a été créée avec succès.",
      id: createdStreaming,
      streamingDatas,
    });
  } catch (error) {
    if (files?.streaming_image) {
      files.streaming_image.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err) console.error("Erreur de suppression du fichier:", err);
        });
      });
    }
    if (files?.streaming_icon) {
      files.streaming_icon.forEach((file) => {
        fs.unlink(file.path, (err) => {
          if (err) console.error("Erreur de suppression du fichier:", err);
        });
      });
    }
    res.status(500).json({ error: error.message });
  }
};

// D - BREAD - DELETE
const destroyStreaming = async (req, res) => {
  const { id } = req.params;
  try {
    await tables.streamings.deleteStreaming(id);
    res.status(200).json({ message: "La plate-forme de streaming a été supprimée avec succès.", id });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  browseStreamings,
  readStreaming,
  readFullStreaming,
  editStreaming,
  addStreaming,
  destroyStreaming,
};
