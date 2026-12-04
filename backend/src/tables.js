const MovieManager = require("./models/MovieManager");
const SerieManager = require("./models/SerieManager");
const SeasonManager = require("./models/SeasonManager");
const EpisodeManager = require("./models/EpisodeManager");
const PersonalityManager = require("./models/PersonalityManager");
const CastingManager = require("./models/CastingManager");
const GenreManager = require("./models/GenreManagers/GenreManager");
const ThemeManager = require("./models/ThemeManagers/ThemeManager");
const StreamingManager = require("./models/StreamingManagers/StreamingManager");
const UniverseManager = require("./models/UniverseManagers/UniverseManager");
const SubUniverseManager = require("./models/SubUniverseManager/SubUniverseManager");
const GenresWorksManager = require("./models/GenreManagers/GenreWorkManager");
const ThemesWorksManager = require("./models/ThemeManagers/ThemeWorkManager");
const UniverseWorksManager = require("./models/UniverseManagers/UniverseWorkManager");
const SubUniverseWorksManager = require("./models/SubUniverseManager/SubUniverseWorkManager");
const StreamingWorksManager = require("./models/StreamingManagers/StreamingWorkManager");
const NationalityManager = require("./models/NationalitiesManagers/NationalityManager");
const NationalityWPManager = require("./models/NationalitiesManagers/NationalityWPManager");

const managers = [
    MovieManager,
    SerieManager,
    SeasonManager,
    EpisodeManager,
    PersonalityManager,
    CastingManager,
    GenreManager,
    ThemeManager,
    StreamingManager,
    UniverseManager,
    SubUniverseManager,
    GenresWorksManager,
    ThemesWorksManager,
    UniverseWorksManager,
    SubUniverseWorksManager,
    StreamingWorksManager,
    NationalityManager,
    NationalityWPManager,
];

const tables = {};

managers.forEach((ManagerClass) => {
    const manager = new ManagerClass();
    tables[manager.table] = manager;
});

module.exports = new Proxy(tables, {
    get(obj, prop) {
        if (prop in obj) {
            return obj[prop];
        }
        throw new Error(`Table "${prop}" does not exist. Did you register it in ${__filename}?`);
    }
});