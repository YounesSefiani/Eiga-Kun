const AbstractManager = require("../AbstractManager");

class StreamingWorkManager extends AbstractManager {
    constructor() {
        super({ table: "streaming_works" });
    }

    // C - CRUD - CREATE
    async bindStreamingToWork(bindGW) {
        try {
            const [streamingToWorkBinded] = await this.database.query(
                `INSERT INTO ${this.table} (streaming_id, movie_id, serie_id, isOriginal) VALUES (?, ?, ?, ?)`,
                [bindGW.streaming_id, bindGW.movie_id, bindGW.serie_id, bindGW.isOriginal]
            );
            return streamingToWorkBinded;
        } catch (error) {
            throw error;
        }
    }
    // R - CRUD - READ
    // U - CRUD - UPDATE
    async editStreamingWork(id, bindGW) {
        try {
            const [streamingToWorkEdited] = await this.database.query(
                `UPDATE ${this.table} SET streaming_id = ?, movie_id = ?, serie_id = ?, isOriginal = ? WHERE id = ?`,
                [bindGW.streaming_id, bindGW.movie_id, bindGW.serie_id, bindGW.isOriginal, id]
            );
            return streamingToWorkEdited;
        } catch (error) {
            throw error;
        }
    }
    // D - CRUD - DELETE
}

module.exports = StreamingWorkManager;