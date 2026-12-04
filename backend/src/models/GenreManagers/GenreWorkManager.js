const AbstractManager = require("../AbstractManager");

class GenreWorkManager extends AbstractManager {
    constructor() {
        super({ table: "genres_works" });
    }

    // C - CRUD - CREATE
    async bindGenreToWork(bindGW) {
        try {
            const [genreToWorkBinded] = await this.database.query(
                `INSERT INTO genres_works (genre_id, movie_id, serie_id) VALUES (?, ?, ?)`,
                [bindGW.genre_id, bindGW.movie_id, bindGW.serie_id]
            );
            return genreToWorkBinded;
        } catch (error) {
            throw error;
        }
    }
    // R - CRUD - READ
    // U - CRUD - UPDATE
    async editGenreWork(id, bindGW) {
        try {
            const [genreToWorkEdited] = await this.database.query(
                `UPDATE genres_works SET genre_id = ?, movie_id = ?, serie_id = ? WHERE id = ?`,
                [bindGW.genre_id, bindGW.movie_id, bindGW.serie_id, id]
            );
            return genreToWorkEdited;
        } catch (error) {
            throw error;
        }
    }
    // D - CRUD - DELETE
}

module.exports = GenreWorkManager;