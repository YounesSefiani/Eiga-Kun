const AbstractManager = require("../AbstractManager");

class UniverseWorkManager extends AbstractManager {
    constructor() {
        super({ table: "universe_works" });
    }

    // C - CRUD - CREATE
    async bindUniverseToWork(bindGW) {
        try {
            const [universeToWorkBinded] = await this.database.query(
                `INSERT INTO universe_works (universe_id, movie_id, serie_id) VALUES (?, ?, ?)`,
                [bindGW.universe_id, bindGW.movie_id, bindGW.serie_id]
            );
            return universeToWorkBinded;
        } catch (error) {
            throw error;
        }
    }
    // R - CRUD - READ
    // U - CRUD - UPDATE
    async editUniverseWork(id, bindGW) {
        try {
            const [universeToWorkEdited] = await this.database.query(
                `UPDATE universe_works SET universe_id = ?, movie_id = ?, serie_id = ? WHERE id = ?`,
                [bindGW.universe_id, bindGW.movie_id, bindGW.serie_id, id]
            );
            return universeToWorkEdited;
        } catch (error) {
            throw error;
        }
    }
    // D - CRUD - DELETE
}

module.exports = UniverseWorkManager;