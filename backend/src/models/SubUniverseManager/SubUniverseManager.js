const AbstractManager = require("../AbstractManager");

class SubUniverseManager extends AbstractManager {
    constructor() {
        super({ table: "subUniverses" });
    }

    // C - CRUD - CREATE
    async createSubUniverse(subUniverse) {
        try {
            const [subUniverseCreated] = await this.database.query(
                `INSERT INTO ${this.table} (universe_id, sub_universe_name, sub_universe_image) VALUES (?, ?, ?)`,
                [subUniverse.universe_id, subUniverse.sub_universe_name, subUniverse.sub_universe_image],
            );
            return subUniverseCreated.insertId;
        } catch (error) {
            throw error;
        }
    }

    // R - CRUD - READ
    async readSubUniverses() {
        const [subUniverses] = await this.database.query(
            `SELECT * FROM ${this.table}`
        );
        return subUniverses;
    }

    async readSubUniverseById(id) {
        const [subUniverse] = await this.database.query(
            `SELECT * FROM ${this.table} WHERE id = ?`,
            [id]
        );
        return subUniverse[0];
    }

    async readSubUniversesInUniverse(universeId) {
        const [subUniverses] = await this.database.query(
            `SELECT ${this.table}.*
            FROM ${this.table}
            WHERE ${this.table}.universe_id = ?`,
            [universeId]
        );
        return subUniverses;
    }

    async readSubUniversesInMovie(movieId) {
        const [subUniverses] = await this.database.query(
            `SELECT ${this.table}.*
            FROM ${this.table}
            JOIN subUniverse_works ON subUniverse_works.subUniverse_id = ${this.table}.id
            JOIN movies ON movies.id = subUniverse_works.movie_id
            WHERE subUniverse_works.movie_id = ?`,
            [movieId]
        );
        return subUniverses;
    }

    async readSubUniversesInSerie(serieId) {
        const [subUniverses] = await this.database.query(
            `SELECT ${this.table}.*
            FROM ${this.table}
            JOIN subUniverse_works ON subUniverse_works.subUniverse_id = ${this.table}.id
            JOIN series ON series.id = subUniverse_works.serie_id
            WHERE subUniverse_works.serie_id = ?`,
            [serieId]
        );
        return subUniverses;
    }

    async readOneSubUniverseMovies(subUniverseId) {
    const [movies] = await this.database.query(
      `SELECT movies.*, ${this.table}.sub_universe_name
        FROM movies
        JOIN subUniverse_works ON movies.id = subUniverse_works.movie_id
        JOIN ${this.table} ON ${this.table}.id = subUniverse_works.subUniverse_id
        WHERE subUniverse_works.subUniverse_id = ?`,
      [subUniverseId],
    );
    return movies;
  }

   async readOneSubUniverseSeries(subUniverseId) {
    const [series] = await this.database.query(
      `SELECT series.*, ${this.table}.sub_universe_name
        FROM series
        JOIN subUniverse_works ON series.id = subUniverse_works.serie_id
        JOIN ${this.table} ON ${this.table}.id = subUniverse_works.subUniverse_id
        WHERE subUniverse_works.subUniverse_id = ?`,
      [subUniverseId],
    );
    return series;
  }

    // U - CRUD - UPDATE
    async updateSubUniverse(id, subUniverse) {
        const [subUniverseUpdated] = await this.database.query(
            `UPDATE ${this.table} SET universe_id = ?, sub_universe_name = ?, sub_universe_image = ? WHERE id = ?`,
            [subUniverse.universe_id, subUniverse.sub_universe_name, subUniverse.sub_universe_image, id]
        );
        return subUniverseUpdated.affectedRows;
    }
    // D - CRUD - DELETE
    async deleteSubUniverse(id) {
        const [subUniverseDeleted] = await this.database.query(
            `DELETE FROM ${this.table} WHERE id = ?`,
            [id]
        );
        return subUniverseDeleted.affectedRows;
    }

}
module.exports = SubUniverseManager;