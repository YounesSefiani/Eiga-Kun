const AbstractManager = require("../AbstractManager");

class UniverseManager extends AbstractManager {
    constructor() {
        super({ table: "universes" });
    }

    // C - CRUD - CREATE
    async createUniverse(universe) {
        try {
            const [universeCreated] = await this.database.query(
                `INSERT INTO ${this.table} (universe_name, universe_image) VALUES (?, ?)`,
                [universe.universe_name, universe.universe_image],
            );
            return universeCreated.insertId;
        } catch (error) {
            throw error;
        }
    }

    // R - CRUD - READ
    async readUniverses() {
        const [universes] = await this.database.query(
            `SELECT * FROM ${this.table}`
        );
        return universes;
    }

    async readUniverseById(id) {
        const [universe] = await this.database.query(
            `SELECT * FROM ${this.table} WHERE id = ?`,
            [id]
        );
        return universe[0];
    }

    async readUniversesInMovie(movieId) {
        const [universes] = await this.database.query(
            `SELECT ${this.table}.id, ${this.table}.universe_name, universe_works.movie_id
            FROM ${this.table}
            JOIN universe_works ON ${this.table}.id = universe_works.universe_id
            WHERE universe_works.movie_id = ?`,
            [movieId]
        );
        return universes;
    }

    async readUniversesInSerie(serieId) {
        const [universes] = await this.database.query(
            `SELECT ${this.table}.id, ${this.table}.universe_name, universe_works.serie_id
            FROM ${this.table}
            JOIN universe_works ON ${this.table}.id = universe_works.universe_id
            WHERE universe_works.serie_id = ?`,
            [serieId]
        );
        return universes;
    }

    async readOneUniverseMovies(universeId) {
        const [movies] = await this.database.query(
            `SELECT movies.*, ${this.table}.universe_name
            FROM movies
            JOIN universe_works ON movies.id = universe_works.movie_id
            JOIN ${this.table} ON ${this.table}.id = universe_works.universe_id
            WHERE universe_works.universe_id = ?`,
            [universeId],
        );
        return movies;
    }

    async readOneUniverseSeries(universeId) {
        const [series] = await this.database.query(
            `SELECT series.*, ${this.table}.universe_name
            FROM series
            JOIN universe_works ON series.id = universe_works.serie_id
            JOIN ${this.table} ON ${this.table}.id = universe_works.universe_id
            WHERE universe_works.universe_id = ?`,
            [universeId],
        );
        return series;
    }

    // U - CRUD - UPDATE
    async updateUniverse(id, universe) {
        const [universeUpdated] = await this.database.query(
            `UPDATE ${this.table} SET universe_name = ?, universe_image = ? WHERE id = ?`,
            [universe.universe_name, universe.universe_image, id]
        );
        return universeUpdated.affectedRows;
    }
    // D - CRUD - DELETE
    async deleteUniverse(id) {
        const [universeDeleted] = await this.database.query(
            `DELETE FROM ${this.table} WHERE id = ?`,
            [id]
        );
        return universeDeleted.affectedRows;
    }

}
module.exports = UniverseManager;