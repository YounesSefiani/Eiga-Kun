const AbstractManager = require("./AbstractManager");

class EpisodeManager extends AbstractManager {
  constructor() {
    super({ table: "episodes" });
  }

  // C - CRUD - CREATE
  async createEpisode(episode) {
    try {
      const [serie] = await this.database.query(
        `SELECT * FROM series WHERE id = ?`,
        [episode.serie_id],
      );
      if (serie.length === 0) {
        throw new Error("Serie not found");
      }
      const [season] = await this.database.query(
        `SELECT * FROM seasons WHERE id = ? AND serie_id = ?`,
        [episode.season_id, episode.serie_id],
      );
      if (season.length === 0) {
        throw new Error("Season not found");
      }

      const maxEpisodes = season[0].nb_episodes;
      const [existingEpisodes] = await this.database.query(
        `SELECT COUNT(*) AS count FROM ${this.table} WHERE season_id = ?`,
        [episode.season_id],
      );
      if (existingEpisodes[0].count >= maxEpisodes) {
        throw new Error(
          `Cette saison comporte ${maxEpisodes} épisodes. Par conséquent, celui-ci est de trop !`,
        );
      }

      const [isEpisodeExist] = await this.database.query(
        `SELECT * FROM ${this.table} WHERE season_id = ? AND episode_number = ?`,
        [episode.season_id, episode.episode_number],
      );
      if (isEpisodeExist.length > 0) {
        throw new Error(
          `L'épisode numéro ${episode.episode_number} existe déjà pour cette saison.`,
        );
      }

      if (episode.episode_number > 1) {
        const [previousEpisode] = await this.database.query(
          `SELECT * FROM ${this.table} WHERE season_id = ? AND episode_number = ?`,
          [episode.season_id, episode.episode_number - 1],
        );
        if (previousEpisode.length === 0) {
          const [episodesofSeason] = await this.database.query(
            `SELECT * FROM ${this.table} WHERE season_id = ? ORDER BY episode_number`,
            [episode.season_id],
          );
          const episodes = Array.isArray(episodesofSeason)
            ? episodesofSeason
            : [];
          throw new Error(
            `Il manque des épisodes avant l'épisode ${
              episode.episode_number
            } ! Episodes existants : ${episodesofSeason
              .map((ep) => ep.episode_number)
              .join(", ")}`,
          );
        }
      }
      const [result] = await this.database.query(
        `INSERT INTO ${this.table} (serie_id, season_id, episode_number, episode_image, episode_title, episode_synopsis, episode_air_date, episode_duration) VALUES (?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          episode.serie_id,
          episode.season_id,
          episode.episode_number,
          episode.episode_image,
          episode.episode_title,
          episode.episode_synopsis,
          episode.episode_air_date,
          episode.episode_duration,
        ],
      );
      return result.insertId;
    } catch (error) {
      throw error;
    }
  }

  // R - CRUD - READ ALL
  async readEpisodes() {
    const [episodes] = await this.database.query(
      `SELECT series.title AS serie_title, ${this.table}.* FROM ${this.table} JOIN seasons ON ${this.table}.season_id = seasons.id JOIN series ON seasons.serie_id = series.id`,
    );
    return episodes;
  }

  // R - CRUD - READ
  async readEpisodeById(id) {
    const [episode] = await this.database.query(
      `SELECT series.title AS serie_title, ${this.table}.* FROM ${this.table} JOIN seasons ON ${this.table}.season_id = seasons.id JOIN series ON seasons.serie_id = series.id WHERE ${this.table}.id = ?`,
      [id],
    );
    return episode[0];
  }

  async readEpisodesBySeason(seasonId) {
    const [episodes] = await this.database.query(
      `SELECT series.id AS serie_id, seasons.id AS season_id, ${this.table}.* FROM ${this.table} JOIN seasons ON ${this.table}.season_id = seasons.id JOIN series ON seasons.serie_id = series.id WHERE seasons.id = ? ORDER BY ${this.table}.episode_number ASC`,
      [seasonId],
    );
    return episodes;
  }

  // U - CRUD - UPDATE
  async updateEpisode(id, episode) {
    const [episodeUpdated] = await this.database.query(
      `UPDATE ${this.table} SET serie_id = ?, season_id = ?, episode_number = ?, episode_image = ?, episode_title = ?, episode_synopsis = ?, episode_air_date = ?, episode_duration = ? WHERE id = ?`,
      [
        episode.serie_id,
        episode.season_id,
        episode.episode_number,
        episode.episode_image,
        episode.episode_title,
        episode.episode_synopsis,
        episode.episode_air_date,
        episode.episode_duration,
        id,
      ],
    );
    return episodeUpdated.affectedRows;
  }

  // D - CRUD - DELETE
  async deleteEpisode(id) {
    const [episodeDeleted] = await this.database.query(
      `DELETE FROM ${this.table} WHERE id = ?`,
      [id],
    );
    return episodeDeleted.affectedRows;
  }
}
module.exports = EpisodeManager;
