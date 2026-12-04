CREATE TABLE movies (
    id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    title VARCHAR(255) NOT NULL,
    original_title VARCHAR(255) NULL,
    poster VARCHAR(255) NULL,
    original_poster VARCHAR(255) NULL,
    background VARCHAR(255) NULL,
    logo VARCHAR(255) NULL,
    original_logo VARCHAR(255) NULL,
    trailer VARCHAR(255) NULL,
    synopsis TEXT NULL,
    release_date DATE NULL,
    duration TIME NULL,
    SCREEN ENUM(
        'Cinema',
        'Streaming',
        'TV',
        'DVD'
    ) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO
    movies (
        title,
        original_title,
        poster,
        original_poster,
        background,
        logo,
        original_logo,
        trailer,
        synopsis,
        release_date,
        duration,
        SCREEN
    )
VALUES (
        "Spider-Man",
        NULL,
        "https://image.tmdb.org/t/p/original/or6XJBVpcEbIkma0V9zshnbEtx4.jpg",
        NULL,
        "https://image.tmdb.org/t/p/original/g0gAtf7S7kKWHTCoeoiWrQqz5SF.jpg",
        "https://image.tmdb.org/t/p/original/j8wlgsvxP6YRBBEHzCE5ECW4JQd.png",
        NULL,
        "https://www.youtube.com/embed/OFijO5eH3ok?si=LILCMAgX5QkzLBTp",
        "Peter Parker est un adolescent ordinaire jusqu'à la morsure d'une araignée génétiquement modifiée. Cette morsure a renforcé sa force, son agilité, en plus d'acquérir sa capacité à grimper sur les murs, un sixième sens arachnéen, et tisser des toiles organiques. Il va devoir mettre tout ça en pratique pour affronter la criminalité et un ennemi coriace.",
        "2002-06-12",
        "02:01:00",
        "Cinema"
    ),
    (
        "Spider-Man 2",
        NULL,
        "https://image.tmdb.org/t/p/original/aGuvNAaaZuWXYQQ6N2v7DeuP6mB.jpg",
        NULL,
        "https://image.tmdb.org/t/p/original/l7YISsScUdvsyHoLlM7x4PIqbiA.jpg",
        "https://image.tmdb.org/t/p/original/qdQT0IXmpbhxZerwwX0HnDWE687.png",
        NULL,
        "https://www.youtube.com/embed/4ZIekwOMhdU?si=jQ_SN1B11H2Q3Fd9",
        "Peter Parker peine à joindre les deux bouts en tant qu'étudiant, photographe et Spider-Man. Et comme si ça ne suffisait pas, ses pouvoirs l'abandonnent, et le moment est mal choisi lorsque qu'un génie, victime de son expérience, devient une nouvelle menace sous le nom de Dr.Octopus.",
        "2004-07-14",
        "02:08:00",
        "Cinema"
    ),
    (
        "Spider-Man 3",
        NULL,
        "https://image.tmdb.org/t/p/original/qFmwhVUoUSXjkKRmca5yGDEXBIj.jpg",
        NULL,
        "https://image.tmdb.org/t/p/original/Meej5GbiO06nxTydA4MeMvmXwv.jpg",
        "https://image.tmdb.org/t/p/original/qMoKekvYqvnnN3WSMBUrnPXQOgq.png",
        NULL,
        "https://www.youtube.com/embed/qK7nMGNlHgk?si=z0AFcIjijIK8EYS4",
        "Peter Parker réussit à vivre sa double vie, il devient le super-héros apprécié de tout New York, et il ne lui reste qu'une seule chose : Epouser Mary-Jane Watson. Mais sa vie prendra une autre tournure lorsqu'il découvre que l'assassin de son oncle est dans la nature, que son meilleur ami veut le tuer pour venger son père. Il va devoir les affronter, dans un nouveau costume noir crée par un symbiote.",
        "2007-05-01",
        "02:19:00",
        "Cinema"
    ),
    (
        "L'Affaire Bojarski",
        NULL,
        "https://image.tmdb.org/t/p/original/r60UQDxVX3ayqlvUDdjPWUfD3x4.jpg",
        NULL,
        "https://image.tmdb.org/t/p/original/gfNgt3QEfuDtRA0QRDVaxoNEqtt.jpg",
        "https://image.tmdb.org/t/p/original/8aZz7rWE0kBG6QxNO1vlNAkDcXE.png",
        NULL,
        "https://www.youtube.com/embed/lz4trma4mCU?si=2nfZdmph1zWVeHWy",
        "D'après une histoire vraie, Jan Bojarski, jeune ingénieur polonais se réfugie en France pendant la guerre. Après avoir essuyé de nombreux refus sur son dépôt de brevets de ses inventions, il utilise ses dons de d'imitations pour fabriquer des faux billets de banque. Ses activités attirent rapidement l'attention d'un inspecteur et ainsi commence une traque qui durera plusieurs années.",
        "2026-01-14",
        "02:08:00",
        "Cinema"
    ),
    (
        "Primate",
        NULL,
        "https://image.tmdb.org/t/p/original/46Qk0CAtmU0ubRtenDFA1pTiwtj.jpg",
        NULL,
        "https://image.tmdb.org/t/p/original/9uakM2woks0JV8HKIc4oatIVS88.jpg",
        "https://image.tmdb.org/t/p/original/3lrUfCP2ftPb3TKIX2SNSISFXq3.png",
        NULL,
        "https://www.youtube.com/embed/My8eVk5Zhoo?si=l-qevreBNy9RwjAM",
        "Ben est un chimpanzé d'une intelligence exceptionnelle. Mais un soir, alors que Lucy et ses amis passent la soirée chez elle, l'attitude de Ben devient change brutalement, à un point qu'il devient dangereux.",
        "2026-01-21",
        "01:29:00",
        "Cinema"
    ),
    (
        "Retour à Silent Hill",
        "Return to Silent Hill",
        "https://image.tmdb.org/t/p/original/n34IL1CF1A5i95pTYI3vtXeaBsg.jpg",
        "https://image.tmdb.org/t/p/original/4xf7KoifUAjMbhSRcjuZv4Eu0FQ.jpg",
        "https://image.tmdb.org/t/p/original/8F7QbPKQfoynSK8j7uVQPvVNZI.jpg",
        "https://image.tmdb.org/t/p/original/7JxcTzGDjAJ2sRjASn5LfbTxmPT.png",
        "https://image.tmdb.org/t/p/original/3HIQW3gW8Dhrfj2kTyVTwtJubU2.png",
        "https://www.youtube.com/embed/3YhZqeDYkEM?si=KTE_3DSV7pmkayjs",
        "James Sunderland, tourmenté par la perte de sa bien-aimée, reçoit une lettre de celle-ci qui lui demande de la rejoindre à Silent Hill. Pris par le désespoir, James décide de retourner dans cette ville pour vérifier si elle est réellement là-bas. Mais il sera confronté à de nombreux énigmes et aux créatures surnaturelles. Adaptation du célèbre jeux vidéo 'Silent Hill 2'.",
        "2026-02-04",
        "01:46:00",
        "Cinema"
    ),
    (
        "Gourou",
        NULL,
        "https://image.tmdb.org/t/p/original/gLEnkNw8BTudY3DpKICeqcxgrXV.jpg",
        NULL,
        "https://image.tmdb.org/t/p/original/t77v17Y74eIQDSITsBHtiySOGPr.jpg",
        "https://image.tmdb.org/t/p/original/9ChAMAppFCfZUPM3CdjmGXHRYCg.png",
        NULL,
        "https://www.youtube.com/embed/fJPl2vIVyQo?si=Kebwd9rF9sApM3Re",
        "Matthieu Vasseur, alias 'Matt', le célèbre coach en développement personnel de France, a une réputation partagée entre ses fans et les autorités qui remettent en question ses méthodes jugées douteuses voire sectaires.",
        "2026-01-28",
        "02:06:00",
        "Cinema"
    );

CREATE TABLE series (
    id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    title VARCHAR(255) NOT NULL,
    original_title VARCHAR(255) NULL,
    poster VARCHAR(255) NULL,
    original_poster VARCHAR(255) NULL,
    background VARCHAR(255) NULL,
    logo VARCHAR(255) NULL,
    original_logo VARCHAR(255) NULL,
    trailer VARCHAR(255) NULL,
    beginning_date DATE NULL,
    ending_date DATE NULL,
    statut ENUM(
        'Prochainement',
        'En cours',
        'Fin de saison',
        'Achevée',
        'Inachevée'
    ) NOT NULL,
    average_episode_duration ENUM(
        '~ 20 - 30 min',
        '~ 30 - 45 min',
        '~ 45 - 60 min'
    ),
    nb_total_seasons INT NOT NULL,
    nb_total_episodes INT NOT NULL,
    SCREEN ENUM('TV', 'Streaming') NOT NULL,
    synopsis TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO
    series (
        title,
        original_title,
        poster,
        original_poster,
        background,
        logo,
        original_logo,
        trailer,
        beginning_date,
        ending_date,
        statut,
        average_episode_duration,
        nb_total_seasons,
        nb_total_episodes,
        SCREEN,
        synopsis
    )
VALUES (
        "Malcolm",
        "Malcolm in the Middle",
        "https://image.tmdb.org/t/p/original/aRd5NJafhAAPXupmTamJGBXonSq.jpg",
        "https://image.tmdb.org/t/p/original/2epY7KDCEHwJw1H9TTRKUVer5S3.jpg",
        "https://image.tmdb.org/t/p/original/ponVeVEpjAoG35LY9aX9kfajlEd.jpg",
        "https://image.tmdb.org/t/p/original/zRW7kuxXsccKOmt7WQUCLadE3Zo.png",
        "https://image.tmdb.org/t/p/original/7aXcNVcQpKYkz07j6pmwyBBiRG3.png",
        "https://www.youtube.com/embed/huobWvHP7qg?si=FZIgcoCK9qOIfGlh",
        "2000-01-09",
        "2006-05-14",
        "Achevée",
        "~ 20 - 30 min",
        7,
        151,
        "TV",
        "Malcolm, un jeune garçon surdoué vit avec sa famille aussi banale que dysfonctionnelle, dans un monde où il se sent incompris, que ce soit chez lui, à l'école, ou ailleurs."
    ),
    (
        "Cobra Kai",
        NULL,
        "https://image.tmdb.org/t/p/original/aMiiVx3rVMMf8VzdcTXIH8PyE06.jpg",
        NULL,
        "https://image.tmdb.org/t/p/original/5NrSIzfcBOFI9HRGV4nRYgMGhDU.jpg",
        "https://image.tmdb.org/t/p/original/pkNOYbuOrm2CcyJcpqRLHN3ZW2m.png",
        NULL,
        "https://www.youtube.com/embed/lYGKnQaPEaY?si=aroZkwuP6HAFvhSn",
        "2018-05-02",
        "2025-02-13",
        "Achevée",
        "~ 30 - 45 min",
        6,
        65,
        "Streaming",
        "34 ans après sa défaite au tournoi de karaté, Johnny Lawrence, la cinquantaine vit une vie modeste mais à la dérive. Toujours hanté par son passé et confronté à son rival, Daniel Larusso, qui vit une vie paisible avec sa famille, Johnny décide de relancer le dojo 'Cobra Kai' pour retrouver un sens à sa vie."
    ),
    (
        "Yu-Gi-Oh!",
        "遊☆戯☆王デュエルモンスターズ",
        "https://image.tmdb.org/t/p/original/mM6c5ISlyKWtie2hGiZWo6hmlhU.jpg",
        "https://image.tmdb.org/t/p/original/gv3hNh1kgkedKyEJMiTRvYl46OQ.jpg",
        "https://image.tmdb.org/t/p/original/gJYZBM200Flldo6im3EEdXslR1j.jpg",
        "https://image.tmdb.org/t/p/original/sgZSJdgFU11RqT9GZEE4ZnWPm2G.png",
        "https://image.tmdb.org/t/p/original/cGnmj3eaGyLrLUzMmE8WoAAJeRy.png",
        "https://www.youtube.com/embed/bfELtLWydL0?si=zvSPBKOjT1I2bNI1",
        "2000-04-18",
        "2004-09-29",
        "Achevée",
        "~ 20 - 30 min",
        4,
        224,
        "TV",
        "Le jeune Yugi Mutou voit sa vie changer lorsqu'il assemble le puzzle millénaire, un artefact de plusieurs milliers d'années qui enferme l'esprit d'un pharaon. Depuis ce jour, le destin de Yugi et de ses amis et le sort de l'humanité se reposent sur un jeu de cartes nommé 'Duel Monsters'."
    );

CREATE TABLE seasons (
    id INT PRIMARY KEY AUTO_INCREMENT,
    serie_id INT NOT NULL,
    season_number INT NOT NULL,
    season_poster VARCHAR(255) NULL,
    nb_episodes INT NULL,
    first_episode_date DATE NULL,
    last_episode_date DATE NULL,
    FOREIGN KEY (serie_id) REFERENCES series (id) ON DELETE CASCADE,
    UNIQUE (serie_id, season_number),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO
    seasons (
        serie_id,
        season_number,
        season_poster,
        nb_episodes,
        first_episode_date,
        last_episode_date
    )
VALUES (
        1,
        1,
        "https://image.tmdb.org/t/p/original/lnZ50D05WNk9Xk9fwjORRTQp8JP.jpg",
        16,
        "2000-01-09",
        "2000-05-21"
    ),
    (
        1,
        2,
        "https://image.tmdb.org/t/p/original/2coMBkg5mqaqdwfjWgibZTACQdj.jpg",
        25,
        "2000-10-05",
        "2001-05-20"
    ),
    (
        3,
        1,
        "https://image.tmdb.org/t/p/original/ylssltQhODJGbtox6h2JgOH6qjd.jpg",
        49,
        "2000-04-18",
        "2001-04-03"
    );

CREATE TABLE episodes (
    id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    serie_id INT NOT NULL,
    season_id INT NOT NULL,
    episode_number INT NOT NULL,
    episode_image VARCHAR(255) NULL,
    episode_title VARCHAR(255) NULL,
    episode_synopsis TEXT NULL,
    episode_air_date DATE NULL,
    episode_duration TIME NULL,
    FOREIGN KEY (serie_id) REFERENCES series (id) ON DELETE CASCADE,
    FOREIGN KEY (season_id) REFERENCES seasons (id) ON DELETE CASCADE,
    UNIQUE (
        serie_id,
        season_id,
        episode_number
    ),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO
    episodes (
        serie_id,
        season_id,
        episode_number,
        episode_image,
        episode_title,
        episode_synopsis,
        episode_air_date,
        episode_duration
    )
VALUES (
        1,
        1,
        1,
        "https://image.tmdb.org/t/p/original/c4RC8fo5DilQjAKqsyCbJIdwjKX.jpg",
        "Je ne suis pas un monstre",
        "Malcolm est transféré, malgré lui, à l'école des surdoués que tout le monde appelle 'Les Têtes d'ampoules' suite à son quotient intellectuel incroyable. Ce qui contraint Malcolm car faire partie de cette classe changerait son quotidien à l'école en enfer.",
        "2000-01-09",
        "00:22:00"
    ),
    (
        1,
        1,
        2,
        "https://image.tmdb.org/t/p/original/oRXFOVvzfbcVGwPSF7MhnmduRjL.jpg",
        "Alerte rouge",
        "Loïs et Hal fête leur anniversaire de marriage, mais la soirée  ne sera pas de tout repos pour Loïs et les garçons à cause d'une robe brûlée et finie dans les toilettes.",
        "2000-01-16",
        "00:22:00"
    ),
    (
        3,
        3,
        1,
        "https://image.tmdb.org/t/p/original/uYXbZEtcQikL2Gh9uCErlmHw77f.jpg",
        "L'âme des cartes",
        "Yugi fait découvrir à ses amis le fameux jeu de cartes de 'Duel de Monstres'. Lorsque Yugi fait mention d'une carte rare détenue par son grand-père, un jeune homme veut la posséder, par n'importe quel moyen...",
        "2000-04-18",
        "00:22:00"
    ),
    (
        3,
        3,
        2,
        "https://image.tmdb.org/t/p/original/7m9cnAnOY4XH9J01zAuvRUoPBl9.jpg",
        "Le gant est jeté",
        "Maximilen Pegasus, fondateur d'Illusion Industriel et inventeur des Duel des monstres, invite Yugi à un duel, d'une manière insolite.",
        "2000-04-25",
        "00:22:00"
    );

CREATE TABLE genres (
    id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    genre_name VARCHAR(255) NOT NULL UNIQUE,
    genre_movie_picture VARCHAR(255) NULL,
    genre_serie_picture VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO
    genres (
        genre_name,
        genre_movie_picture,
        genre_serie_picture
    )
VALUES (
        "Action",
        "https://image.tmdb.org/t/p/original/bvk2AAH64lP2YZs02Q3jskfHT8j.jpg",
        "https://image.tmdb.org/t/p/original/AuPeBktAMDka67c14dA3zcr8IFa.jpg"
    ),
    (
        "Comédie",
        "https://image.tmdb.org/t/p/original/bQlw59HncOXX9alFlOYKHAvSnm.jpg",
        "https://image.tmdb.org/t/p/original/b46Lh2ZjDjsPhwNf3tZ0HQsZm0b.jpg"
    ),
    (
        "Horreur",
        "https://image.tmdb.org/t/p/original/jfimbZmqygM83yShL4Ayc7zGgLl.jpg",
        "https://image.tmdb.org/t/p/original/2U5TIRedxunAKImYmtuCyEkFQgc.jpg"
    ),
    (
        "Science-Fiction",
        "https://image.tmdb.org/t/p/original/y1GbghWnGatAFajOJZ7xAkOfaGZ.jpg",
        "https://image.tmdb.org/t/p/original/q8tP6Esc8uOzrOtR0xB6YDUQtxU.jpg"
    ),
    (
        "Fantastique",
        "https://image.tmdb.org/t/p/original/ua5EHfleb44L5hfHPs2BPqRAove.jpg",
        "https://image.tmdb.org/t/p/original/wXSnajAZ5ppTKa8Z5zzWGOK85YH.jpg"
    ),
    (
        "Thriller",
        "https://image.tmdb.org/t/p/original/jwBs4djVIe9Kz3Vu9rsI9aEEKWU.jpg",
        "https://image.tmdb.org/t/p/original/4KuffyzUKFwJ8EyPVr4kqWgF1uZ.jpg"
    ),
    (
        "Drame",
        "https://image.tmdb.org/t/p/original/kjWIp6COK4MKF0KSffzUD8l9Kuo.jpg",
        "https://image.tmdb.org/t/p/original/aZz0AOpYcDyYwfET9k6j3QQXPuS.jpg"
    ),
    (
        "Animation",
        "https://image.tmdb.org/t/p/original/lxD5ak7BOoinRNehOCA85CQ8ubr.jpg",
        "https://image.tmdb.org/t/p/original/jIArNHIekrCSVgdMbKPAXpPY03Y.jpg"
    ),
    (
        "Anime",
        "https://image.tmdb.org/t/p/original/m4TUa2ciEWSlk37rOsjiSIvZDXE.jpg",
        "https://image.tmdb.org/t/p/original/z67lpMtm8YGykJO4p89meuNMvj8.jpg"
    ),
    (
        "Biopic",
        "https://image.tmdb.org/t/p/original/bBdYxkiDVGjKHmlyGa5WG1EVTI4.jpg",
        "https://image.tmdb.org/t/p/original/aaJF5D0XfgNoBJFQE8tOtJI5BgC.jpg"
    ),
    (
        "Western",
        "https://image.tmdb.org/t/p/original/x4biAVdPVCghBlsVIzB6NmbghIz.jpg",
        "https://image.tmdb.org/t/p/original/miOZ4RQPDrYnOZ4gRUw15Bm6C3s.jpg"
    ),
    (
        "Famille",
        "https://image.tmdb.org/t/p/original/g4vmdG0yJK3SRsotx34FOEDelZr.jpg",
        "https://image.tmdb.org/t/p/original/wa9pErJMpv0BzygPoeAa45GYvn0.jpg"
    );

CREATE TABLE genres_works (
    id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    genre_id INT NOT NULL,
    movie_id INT NULL,
    serie_id INT NULL,
    FOREIGN KEY (genre_id) REFERENCES genres (id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies (id) ON DELETE CASCADE,
    FOREIGN KEY (serie_id) REFERENCES series (id) ON DELETE CASCADE
);

INSERT INTO
    genres_works (genre_id, movie_id, serie_id)
VALUES (1, 1, NULL),
    (1, 2, NULL),
    (1, 3, NULL),
    (2, NULL, 1);

CREATE TABLE themes (
    id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    theme_name VARCHAR(255) NOT NULL,
    theme_movie_picture VARCHAR(255) NULL,
    theme_serie_picture VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO
    themes (
        theme_name,
        theme_movie_picture,
        theme_serie_picture
    )
VALUES (
        "Adaptation de jeux vidéo",
        "https://image.tmdb.org/t/p/original/3BBjkQmdGacKYZtpmK2vIfuDmON.jpg",
        "https://image.tmdb.org/t/p/original/8oTP3o5yZXJmP19VXdVCcHGlYhZ.jpg"
    ),
    (
        "Adaptation de roman",
        "https://image.tmdb.org/t/p/original/9nmW36k7TrBYB6abpjcFBuCDDoP.jpg",
        "https://image.tmdb.org/t/p/original/wzfhryDOHQ1hdDIwETz5f0oQmv.jpg"
    ),
    (
        "Adaptation de comics",
        "https://image.tmdb.org/t/p/original/t9kQnqiaxQ8TLB25rTzDKLd0fdM.jpg",
        "https://image.tmdb.org/t/p/original/fh2CStc3fKFYhkKOFyUHBGksRWj.jpg"
    ),
    (
        "Adaptation de bande-dessinée",
        "https://image.tmdb.org/t/p/original/2gaZoIp1h8tSBNKARaSjzTVaC23.jpg",
        "https://image.tmdb.org/t/p/original/512x7nLFVWFnBtb1HFm9jYcCj7x.jpg"
    ),
    (
        "Super-Héros",
        "https://image.tmdb.org/t/p/original/pGFQCp12a8andfPlpnmXz44IIvY.jpg",
        "https://image.tmdb.org/t/p/original/bI37vIHSH7o4IVkq37P8cfxQGMx.jpg"
    ),
    (
        "Arts-Martiaux",
        "https://image.tmdb.org/t/p/original/lFuo2EY659uWBHbWrQMc69BplGl.jpg",
        "https://image.tmdb.org/t/p/original/vYohfMFhXEOoqrtQfOdc6rwpdJD.jpg"
    ),
    (
        "Paranormal",
        "https://image.tmdb.org/t/p/original/1AXNgpcJ4Ks4vZ6MlpyyRNw5OGD.jpg",
        "https://image.tmdb.org/t/p/original/vE4o5pe7VczUxVNyof7XNgnv3ZW.jpg"
    ),
    (
        "Hôpital",
        "https://image.tmdb.org/t/p/original/bE2UPmPT1hI1hhpkrVdrfJfEQYy.jpg",
        "https://image.tmdb.org/t/p/original/b1t0mS2MAqnMdh5opqi94rlDEjn.jpg"
    ),
    (
        "Police",
        "https://image.tmdb.org/t/p/original/zuskekrfW3gj9ttXNVhfdHe5n22.jpg",
        "https://image.tmdb.org/t/p/original/wyspZaGs7CXceV3Ct7NJhcKNDkn.jpg"
    );

CREATE TABLE themes_works (
    id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    theme_id INT NOT NULL,
    movie_id INT NULL,
    serie_id INT NULL,
    FOREIGN KEY (theme_id) REFERENCES themes (id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies (id) ON DELETE CASCADE,
    FOREIGN KEY (serie_id) REFERENCES series (id) ON DELETE CASCADE
);

INSERT INTO
    themes_works (theme_id, movie_id, serie_id)
VALUES (5, 1, NULL),
    (5, 2, NULL),
    (5, 3, NULL);

CREATE TABLE streamings (
    id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    streaming_name VARCHAR(255) NOT NULL,
    streaming_image VARCHAR(255) NOT NULL,
    streaming_icon VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO
    streamings (
        streaming_name,
        streaming_image,
        streaming_icon
    )
VALUES (
        "Netflix",
        "https://mir-s3-cdn-cf.behance.net/project_modules/1400/3f4fda87427327.5db8191c88bea.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/f/ff/Netflix-new-icon.png?utm_source=commons.wikimedia.org&utm_campaign=index&utm_content=original"
    ),
    (
        "Amazon Prime Video",
        "https://variety.com/wp-content/uploads/2024/10/Prime-Video-Logo-Embed.jpg?w=1000&h=667&crop=1",
        "https://play-lh.googleusercontent.com/qyXqjzPggunbifX0ODhCehdy4ei0F90u0N3f4pPk8NhgCZD75dH8bdQYPROGRVlTVOs8B8JAT58X6ImMZv5ugHg"
    ),
    (
        "Disney +",
        "https://i.ytimg.com/vi/EWxFJlPN8Iw/maxresdefault.jpg",
        "https://upload.wikimedia.org/wikipedia/commons/2/22/Official_Disney.com_Logo.jpg?utm_source=fr.wikipedia.org&utm_campaign=index&utm_content=original"
    ),
    (
        "HBO Max",
        "https://sm.ign.com/ign_fr/cover/h/hbo-max/hbo-max_gq6p.jpg",
        "https://m.media-amazon.com/images/I/717+-1StDDL.png"
    ),
    (
        "Crunchyroll",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTtToWszhYVoWIfFVQjfhWHRTqeWrw9Dx0BognxRkhSXA&s=10",
        "https://m.media-amazon.com/images/I/41o03HyOYlL.png"
    );

CREATE TABLE streaming_works (
    id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    streaming_id INT NOT NULL,
    movie_id INT NULL,
    serie_id INT NULL,
    isOriginal BOOLEAN NOT NULL,
    FOREIGN KEY (streaming_id) REFERENCES streamings (id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies (id) ON DELETE CASCADE,
    FOREIGN KEY (serie_id) REFERENCES series (id) ON DELETE CASCADE
);

INSERT INTO
    streaming_works (
        streaming_id,
        movie_id,
        serie_id,
        isOriginal
    )
VALUES (3, 1, NULL, FALSE),
    (3, 2, NULL, FALSE),
    (3, 3, NULL, FALSE),
    (3, NULL, 1, FALSE);

CREATE TABLE universes (
    id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    universe_name VARCHAR(255) NOT NULL,
    universe_image VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO
    universes (universe_name, universe_image)
VALUES (
        "Marvel Studios",
        "https://www.comicsblog.fr/images/news/crop2_mst-2029.jpg"
    );

CREATE TABLE universe_works (
    id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    universe_id INT NOT NULL,
    movie_id INT NULL,
    serie_id INT NULL,
    FOREIGN KEY (universe_id) REFERENCES universes (id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies (id) ON DELETE CASCADE,
    FOREIGN KEY (serie_id) REFERENCES series (id) ON DELETE CASCADE
);

INSERT INTO
    universe_works (
        universe_id,
        movie_id,
        serie_id
    )
VALUES (1, 1, NULL),
    (1, 2, NULL),
    (1, 3, NULL);

CREATE TABLE subUniverses (
    id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    universe_id INT NOT NULL,
    sub_universe_name VARCHAR(255) NOT NULL,
    sub_universe_image VARCHAR(255) NULL,
    FOREIGN KEY (universe_id) REFERENCES universes (id) ON DELETE CASCADE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO
    subUniverses (
        universe_id,
        sub_universe_name,
        sub_universe_image
    )
VALUES (
        1,
        "Spider-Man",
        "https://www.comicsblog.fr/images/news/crop2_mst-2029.jpg"
    );

CREATE TABLE subUniverse_works (
    id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    subUniverse_id INT NOT NULL,
    movie_id INT NULL,
    serie_id INT NULL,
    FOREIGN KEY (subUniverse_id) REFERENCES subUniverses (id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies (id) ON DELETE CASCADE,
    FOREIGN KEY (serie_id) REFERENCES series (id) ON DELETE CASCADE
);

INSERT INTO
    subUniverse_works (
        subUniverse_id,
        movie_id,
        serie_id
    )
VALUES (1, 1, NULL),
    (1, 2, NULL),
    (1, 3, NULL);

CREATE TABLE nationalities (
    id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    nationality_name VARCHAR(255) NOT NULL,
    nationality_flag VARCHAR(255) NULL,
    nationality_code VARCHAR(10) NOT NULL
);

INSERT INTO
    nationalities (
        nationality_name,
        nationality_flag,
        nationality_code
    )
VALUES (
        "Etats-Unis",
        "https://upload.wikimedia.org/wikipedia/en/a/a4/Flag_of_the_United_States.svg",
        "USA"
    ),
    (
        "France",
        "https://upload.wikimedia.org/wikipedia/en/c/c3/Flag_of_France.svg",
        "FR"
    ),
    (
        "Japon",
        "https://upload.wikimedia.org/wikipedia/en/9/9e/Flag_of_Japan.svg",
        "JP"
    ),
    (
        "Royaume-Uni",
        "https://upload.wikimedia.org/wikipedia/en/a/ae/Flag_of_the_United_Kingdom.svg",
        "UK"
    ),
    (
        "Allemagne",
        "https://upload.wikimedia.org/wikipedia/en/b/ba/Flag_of_Germany.svg",
        "DE"
    ),
    (
        "Italie",
        "https://upload.wikimedia.org/wikipedia/en/0/03/Flag_of_Italy.svg",
        "IT"
    ),
    (
        "Espagne",
        "https://upload.wikimedia.org/wikipedia/en/9/9a/Flag_of_Spain.svg",
        "ES"
    ),
    (
        "Canada",
        "https://upload.wikimedia.org/wikipedia/en/c/cf/Flag_of_Canada.svg",
        "CA"
    ),
    (
        "Australie",
        "https://upload.wikimedia.org/wikipedia/en/b/b9/Flag_of_Australia.svg",
        "AU"
    ),
    (
        "Inde",
        "https://upload.wikimedia.org/wikipedia/en/4/41/Flag_of_India.svg",
        "IN"
    ),
    (
        "Chine",
        "https://upload.wikimedia.org/wikipedia/commons/f/fa/Flag_of_the_People%27s_Republic_of_China.svg",
        "CN"
    ),
    (
        "Brésil",
        "https://upload.wikimedia.org/wikipedia/en/0/05/Flag_of_Brazil.svg",
        "BR"
    ),
    (
        "Mexique",
        "https://upload.wikimedia.org/wikipedia/commons/f/fc/Flag_of_Mexico.svg",
        "MX"
    ),
    (
        "Argentine",
        "https://upload.wikimedia.org/wikipedia/commons/1/1a/Flag_of_Argentina.svg",
        "AR"
    ),
    (
        "Corée du Sud",
        "https://upload.wikimedia.org/wikipedia/commons/0/09/Flag_of_South_Korea.svg",
        "KR"
    );

CREATE TABLE personalities (
    id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    fullname VARCHAR(255) NOT NULL,
    personality_picture VARCHAR(255) NULL,
    birth_date DATE NULL,
    death_date DATE NULL,
    notable_movies VARCHAR(255) NULL,
    notable_series VARCHAR(255) NULL,
    profession VARCHAR(255) NULL,
    biography TEXT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO
    personalities (
        fullname,
        personality_picture,
        birth_date,
        death_date,
        notable_movies,
        notable_series,
        profession,
        biography
    )
VALUES (
        "Tobey Maguire",
        "https://image.tmdb.org/t/p/original/dvnElosRaSHzek06edIk7VHCrV5.jpg",
        "1975-06-27",
        NULL,
        "Spider-Man 1, Spider-Man 2, Spider-Man 3, Pleasantville....",
        NULL,
        "Acteur, Producteur",
        "Tobey Maguire est un acteur et producteur américain, révélé dans les années 90 par les films 'Pleasantville', 'Ice Storm', et 'Wonder Boys'. C'est dans les années 2000 que Tobey Maguire acquiert une grande notoriété mondiale grâce à son interprétation de Peter Parker, alias Spider-Man, dans la trilogie des films 'Spider-Man', de Sam Raimi, 2002 à 2007. Il a retrouvé son rôle mythique pour le film 'Spider-Man: No Way Home', aux côtés de son successeur Andrew Garfield (The Amazing Spider-Man 1 & 2, en 2012 et 2014) et l'actuel interprète de Spidey : Tom Holland."
    ),
    (
        "Kirsten Dunst",
        "https://image.tmdb.org/t/p/original/sFYHUU1gWd57pttD8732tkBsXV5.jpg",
        "1982-04-30",
        NULL,
        "Spider-Man 1, Spider-Man 2, Spider-Man 3, Jumanji, Entretien avec un vampire...",
        NULL,
        "Actrice",
        "Kirsten Dunst est une actrice et mannequin américano-allemande, révélée dans les années 90 par les films 'Jumanji', 'Entretien avec un vampire', et 'Virgin Suicide'. Elle se fait connaître dans le monde grâce à son rôle de Mary-Jane Watson dans la trilogie Spider-Man de Sam Raimi de 2002 à 2007, aux côtés de Tobey Maguire et James Franco."
    );

CREATE TABLE castings (
    id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
    personality_id INT NOT NULL,
    movie_id INT NULL,
    serie_id INT NULL,
    side ENUM('Acting', 'Directing') NOT NULL,
    role VARCHAR(255) NOT NULL,
    presence_serie VARCHAR(255) NULL,
    FOREIGN KEY (personality_id) REFERENCES personalities (id) ON DELETE CASCADE,
    FOREIGN KEY (movie_id) REFERENCES movies (id) ON DELETE CASCADE,
    FOREIGN KEY (serie_id) REFERENCES series (id) ON DELETE CASCADE
);

INSERT INTO
    castings (
        personality_id,
        movie_id,
        serie_id,
        side,
        role,
        presence_serie
    )
VALUES (
        1,
        1,
        NULL,
        'Acting',
        'Peter Parker / Spider-Man',
        NULL
    ),
    (
        1,
        2,
        NULL,
        'Acting',
        'Peter Parker / Spider-Man',
        NULL
    ),
    (
        1,
        3,
        NULL,
        'Acting',
        'Peter Parker / Spider-Man',
        NULL
    ),
    (
        2,
        1,
        NULL,
        'Acting',
        'Mary-Jane Watson',
        NULL
    ),
    (
        2,
        2,
        NULL,
        'Acting',
        'Mary-Jane Watson',
        NULL
    ),
    (
        2,
        3,
        NULL,
        'Acting',
        'Mary-Jane Watson',
        NULL
    );

     CREATE TABLE nationalities_works_personalities (
        id INT PRIMARY KEY AUTO_INCREMENT NOT NULL,
        nationality_id INT NOT NULL,
        movie_id INT NULL,
        serie_id INT NULL,
        personality_id INT NULL,
        FOREIGN KEY (nationality_id) REFERENCES nationalities(id) ON DELETE CASCADE,
        FOREIGN KEY (movie_id) REFERENCES movies(id) ON DELETE CASCADE,
        FOREIGN KEY (serie_id) REFERENCES series(id) ON DELETE CASCADE,
        FOREIGN KEY (personality_id) REFERENCES personalities(id) ON DELETE CASCADE
    );

    INSERT INTO nationalities_works_personalities (
        nationality_id,
        movie_id,
        serie_id,
        personality_id
    )
VALUES (
        1,
        1,
        NULL,
        NULL
    ),
    (
        1,
        2,
        NULL,
        NULL
    ),
    (
        1,
        3,
        NULL,
        NULL
    ),
    (
        2,
        4,
        NULL,
        NULL
    ),
    (
        1,
        NULL,
        1,
        NULL
    ),
    (
        1,
        NULL,
        NULL,
        1
    ),
    (
        1,
        NULL,
        NULL,
        2
    ),
    (
        5,
        NULL,
        NULL,
        2
    );

CREATE TABLE users (
    id INT PRIMARY KEY AUTO_INCREMENT,
    username VARCHAR(255) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    user_image VARCHAR(255) NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

INSERT INTO
    users (
        username,
        email,
        password,
        user_image
    )
VALUES (
        'machin',
        'machin@example.com',
        'password12345!',
        NULL
    );