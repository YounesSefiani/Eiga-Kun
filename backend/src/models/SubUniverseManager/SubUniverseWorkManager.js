const AbstractManager = require("../AbstractManager");

class SubUniverseWorkManager extends AbstractManager {
    constructor() {
        super({ table: "subUniverse_works" });
    }

    // C - CRUD - CREATE
    async bindSubUniverseToWork(bindGW) {
        try {
            const [subUniverseToWorkBinded] = await this.database.query(
                `INSERT INTO ${this.table} (subUniverse_id, movie_id, serie_id) VALUES (?, ?, ?)`,
                [bindGW.subUniverse_id, bindGW.movie_id, bindGW.serie_id]
            );
            return subUniverseToWorkBinded;
        } catch (error) {
            throw error;
        }
    }
    // R - CRUD - READ
    // U - CRUD - UPDATE
    async editSubUniverseWork(id, bindGW) {
        try {
            const [subUniverseToWorkEdited] = await this.database.query(
                `UPDATE ${this.table} SET subUniverse_id = ?, movie_id = ?, serie_id = ? WHERE id = ?`,
                [bindGW.subUniverse_id, bindGW.movie_id, bindGW.serie_id, id]
            );
            return subUniverseToWorkEdited;
        } catch (error) {
            throw error;
        }
    }
    // D - CRUD - DELETE
    async deleteSubUniverseWork(id) {
        try {
            const [subUniverseToWorkDeleted] = await this.database.query(
                `DELETE FROM ${this.table} WHERE id = ?`,
                [id]
            );
            return subUniverseToWorkDeleted;
        } catch (error) {
            throw error;
        }
    }
}

module.exports = SubUniverseWorkManager;