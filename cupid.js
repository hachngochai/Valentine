//GAME
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
};
let currentRound = 1;
class Heart extends Phaser.GameObjects.Sprite {
    constructor(e, t, s, i) {
        super(e, t, s, "heart"),
        (this.heartType = i),
        this.setTexture("red" === i ? "redHeart" : "heart"),
        e.physics.world.enable(this),
        e.add.existing(this),
        this.body.setCollideWorldBounds(!0),
        this.body.setBounce(1, 1),
        (this.scene = e),
        e.physics.add.collider(this, e.player, this.handleCollision.bind(this));
    }
    handleCollision() {
        this.scene.gameOver();
    }
    update(e, t) {
        let s = Phaser.Math.Angle.Between(
        this.x,
        this.y,
        this.scene.player.x,
        this.scene.player.y
        );
        this.body.setVelocity(100 * Math.cos(s), 100 * Math.sin(s));
    }
}
class Arrow extends Phaser.GameObjects.Image {
    constructor(e) {
        super(e, 0, 0, "arrow"),
        e.physics.world.enable(this),
        e.add.existing(this),
        this.setOrigin(0.5, 1.5),
        this.body.setCircle(4),
        (this.speed = Phaser.Math.GetSpeed(600, 1));
    }
    fire(e, t, s, i) {
        this.setActive(!0),
        this.setVisible(!0),
        this.setAlpha(0),
        this.setPosition(s, i),
        this.setScale(1);
        let a = Phaser.Math.Angle.Between(e, t, s, i) - 0.4;
        this.setRotation(a),
        (this.incX = Math.cos(a)),
        (this.incY = Math.sin(a)),
        (this.lifespan = 1e3),
        this.scene.tweens.add({
            targets: this,
            alpha: 1,
            duration: 100,
            ease: "Linear"
        });
    }
    update(e, t) {
        this.body.setCircle(4, this.width / 2 - 4, this.height / 2 - 4),
        this.body.setCircle().rotation > 60 &&
            (this.body.setCircle().offset.x += 10),
        this.body.setCircle().rotation > 100 &&
            (this.body.setCircle().offset.x += 15),
        this.body.setCircle().rotation > 130 &&
            ((this.body.setCircle().offset.x += 25),
            (this.body.setCircle().offset.y -= 10)),
        this.body.setCircle().rotation > 150 &&
            ((this.body.setCircle().offset.x += 25),
            (this.body.setCircle().offset.y -= 0)),
        this.body.setCircle().rotation > 160 &&
            ((this.body.setCircle().offset.x += 25),
            (this.body.setCircle().offset.y += 15)),
        this.body.setCircle().rotation > 170 &&
            ((this.body.setCircle().offset.x += 25),
            (this.body.setCircle().offset.y += 5)),
        this.body.setCircle().rotation < -140 &&
            this.body.setCircle().rotation > -180 &&
            ((this.body.setCircle().offset.x += 25),
            (this.body.setCircle().offset.y += 25)),
        this.body.setCircle().rotation < -100 &&
            this.body.setCircle().rotation > -140 &&
            ((this.body.setCircle().offset.x -= 5),
            (this.body.setCircle().offset.y += 35)),
        (this.lifespan -= t),
        (this.x -= this.incX * (this.speed * t)),
        (this.y -= this.incY * (this.speed * t)),
        this.lifespan <= 0 && (this.setActive(!1), this.setVisible(!1));
    }
}
class GameCupid extends Phaser.Scene {
  constructor() {
    super("GameCupid");

    this.mouseY = 0;
    this.mouseX = 0;
    this.isDown = false;
    this.lastFired = 0;

    this.stats = null;
    this.speed = null;
    this.player = null;
    this.arrows = null;
    this.bg = null;

    this.bScore = 0;
    this.bTime = 60;
  }

preload() {
    this.load.image("bg", "media/cloud.png"),
    this.load.image("player", "media/cupid.png"),
    this.load.image("arrow", "media/arrow.png"),
    this.load.spritesheet(
        "heart",
        "media/pink_heart.png",
        {
        frameWidth: 66,
        frameHeight: 54
        }
    ),
    this.load.spritesheet(
        "redHeart",
        "media/red_heart.png",
        {
        frameWidth: 66,
        frameHeight: 54
        }
    ),
    this.load.audio(
        "hitSound",
        "media/pop-heart.mp3"
    );
    this.load.audio("ambient", "media/ambient.mp3");
}

create() {
    // Add your initialization code here
    this.bg = this.add.tileSprite(0, 0, config.width, config.height, "bg");
    this.bg.setOrigin(0, 0);
    this.physics.world.setBounds(
    0,
    0,
    this.cameras.main.width,
    this.cameras.main.height
    );

    this.arrows = this.add.group({
    classType: Arrow,
    maxSize: 4,
    runChildUpdate: true
    });

    this.player = this.add
    .sprite(
        this.cameras.main.width / 2,
        this.cameras.main.height / 2,
        "player"
    )
    .setDepth(1);
    this.physics.world.enable(this.player);
    this.player.body.setCollideWorldBounds(true);

    this.input.on("pointerdown", (e) => {
    this.isDown = true;
    this.mouseX = e.x;
    this.mouseY = e.y;
    });

    this.input.on("pointermove", (e) => {
    this.mouseX = e.x;
    this.mouseY = e.y;
    });

    this.input.on("pointerup", () => {
    this.isDown = false;
    });

    this.heartsGroup = this.physics.add.group({
    classType: Heart,
    runChildUpdate: true
    });

    this.spawnEvents = [
    this.time.addEvent({
        delay: 1500,
        callback: this.spawnHeart,
        callbackScope: this,
        loop: true
    }),
    this.time.addEvent({
        delay: 10000,
        callback: () => {
        this.time.addEvent({
            delay: 1000,
            callback: this.spawnHeart,
            callbackScope: this,
            loop: true
        });
        },
        callbackScope: this,
        loop: false
    }),
    this.time.addEvent({
        delay: 15000,
        callback: () => {
        this.time.addEvent({
            delay: 800,
            callback: this.spawnHeart,
            callbackScope: this,
            loop: true
        });
        },
        callbackScope: this,
        loop: false
    }),
    this.time.addEvent({
        delay: 25000,
        callback: () => {
        this.time.addEvent({
            delay: 400,
            callback: this.spawnHeart,
            callbackScope: this,
            loop: true
        });
        },
        callbackScope: this,
        loop: false
    }),
    this.time.addEvent({
        delay: 30000,
        callback: () => {
        this.time.addEvent({
            delay: 300,
            callback: this.spawnHeart,
            callbackScope: this,
            loop: true
        });
        },
        callbackScope: this,
        loop: false
    }),
    this.time.addEvent({
        delay: 45000,
        callback: () => {
        this.time.addEvent({
            delay: 100,
            callback: this.spawnHeart,
            callbackScope: this,
            loop: true
        });
        },
        callbackScope: this,
        loop: false
    })
    ];

    this.physics.add.overlap(
    this.player,
    this.heartsGroup,
    this.handleCollision.bind(this)
    );

    this.score = 0;
    this.totalTime = 60;
    this.time.addEvent({
    delay: 1000,
    callback: this.updateTimer,
    callbackScope: this,
    loop: true
    });

    this.scoreElement = document.querySelector(".score-count");
    this.timerMinutesElement = document.querySelector(".minutes");
    this.timerSecondsElement = document.querySelector(".seconds");
    this.roundCountElement = document.querySelector(".round-number");
    this.roundNumberElement = document.querySelector(".round-count");
    this.roundScoreNumberElement = document.querySelector(".score-number");
    this.uiNextRoundElement = document.querySelector(".ui-round");
    this.overlayBox = document.querySelector(".overlay");

    this.cursors = this.input.keyboard.createCursorKeys();
    this.spacebar = this.input.keyboard.addKey(
    Phaser.Input.Keyboard.KeyCodes.SPACE
    );
    this.rotateLeftKey = this.input.keyboard.addKey(
    Phaser.Input.Keyboard.KeyCodes.Z
    );
    this.rotateRightKey = this.input.keyboard.addKey(
    Phaser.Input.Keyboard.KeyCodes.X
    );

    this.hitSound = this.sound.add("hitSound");
    if (!this.ambientSound || !this.ambientSound.isPlaying) {
    this.ambientSound = this.sound.add("ambient", {
        loop: true,
        volume: 0.2
    });
    this.ambientSound.play();
    }

    document.querySelector(".next-round").addEventListener("click", () => {
    this.resetGame();
    this.isDown = !1;
    this.uiNextRoundElement.style.display = "none";
    this.overlayBox.style.display = "none";
    });

    document.querySelector(".reset").addEventListener("click", () => {
    document.querySelector(".reset").style.display = "none";
    this.resetGame();
    });
}

resetGame() {
    this.spawnEvents.forEach((event) => event.remove());

    this.heartsGroup.clear(true, true);

    this.player.setPosition(
    this.cameras.main.width / 2,
    this.cameras.main.height / 2
    );

    this.score = 0;
    this.totalTime = 60;

    this.scene.restart();
}

updateRoundUI() {
    (this.roundCountElement.textContent = currentRound - 1),
    (this.roundNumberElement.textContent = currentRound),
    (this.roundScoreNumberElement.textContent = this.bScore),
    (this.uiNextRoundElement.style.display = "flex"),
    (this.overlayBox.style.display = "block");
}
updateTimer() {
    this.totalTime--;
    let e = Math.floor(this.totalTime / 60),
    t = this.totalTime % 60;
    (this.timerMinutesElement.textContent = String(e).padStart(2, "0")),
    (this.timerSecondsElement.textContent = `: ${String(t).padStart(
        2,
        "0"
    )}`),
    this.bTime > this.totalTime && (this.bTime = this.totalTime),
    this.totalTime <= 0 && this.gameOver();
}
handleCollision() {}
gameOver() {
    currentRound++;
    this.bScore < this.score && (this.bScore = this.score);

    if (currentRound <= 3) {
    this.updateRoundUI();
    this.scene.pause();
    } else {
    this.showHighScore();
    this.scene.pause();
    }
}
showHighScore() {
    const resetBtn = document.querySelector(".reset");
    resetBtn.style.display = "block";
    currentRound = 1;
    this.score = 0;
    this.bScore = 0;
}
spawnHeart() {
    let e, t;
    do
    (e = Phaser.Math.Between(0, this.cameras.main.width)),
        (t = Phaser.Math.Between(0, this.cameras.main.height));
    while (
    300 > Phaser.Math.Distance.Between(e, t, this.player.x, this.player.y)
    );
    let s = this.heartsGroup.get(
    e,
    t,
    Math.floor(10 * Math.random()) > 8 ? "red" : "pink"
    );
    s && (s.body.reset(e, t), s.setAlpha(1), s.setActive(!0), s.setVisible(!0));
}
arrowHitHeart(e, t, s) {
    if ("red" == t.heartType) {
    this.anims.create({
        key: "heartAnimationRed",
        frames: this.anims.generateFrameNumbers("redHeart", {
        start: 0,
        end: 3
        }),
        frameRate: 5,
        repeat: -1
    });
    let i = this.add.sprite(t.x, t.y);
    i.play("heartAnimationRed"),
        this.tweens.add({
        targets: i,
        alpha: 0,
        duration: 500,
        delay: 500,
        onComplete() {
            i.destroy();
        }
        });
    }
    if ("pink" == t.heartType) {
    this.anims.create({
        key: "heartAnimationPink",
        frames: this.anims.generateFrameNumbers("heart", {
        start: 0,
        end: 3
        }),
        frameRate: 5,
        repeat: -1
    });
    let a = this.add.sprite(t.x, t.y);
    a.play("heartAnimationPink"),
        this.tweens.add({
        targets: a,
        alpha: 0,
        duration: 500,
        delay: 500,
        onComplete() {
            a.destroy();
        }
        });
    }
    e.setActive(!1),
    e.setVisible(!1),
    t.body.destroy(),
    "red" == t.heartType ? (this.score += 5) : (this.score += 1),
    t.setVisible(!1),
    this.hitSound.play(),
    this.hitSound.setVolume(0.1);
}
update(e, t) {
    if (((this.bg.tilePositionX -= 1), this.isDown && e > this.lastFired)) {
    let s = this.arrows.get();
    s &&
        (s.fire(this.mouseX, this.mouseY, this.player.x, this.player.y),
        (this.lastFired = e + 50));
    }
    this.player.setRotation(
    Phaser.Math.Angle.Between(
        this.mouseX,
        this.mouseY,
        this.player.x,
        this.player.y
    ) -
        Math.PI / 2 -
        4.870796326794896
    ),
    this.input.on("pointermove", (e) => {
        let t = Phaser.Math.Angle.Between(
        this.player.x,
        this.player.y,
        e.x,
        e.y
        );
        (this.player.x = e.x + -100 * Math.cos(t)),
        (this.player.y = e.y + -100 * Math.sin(t)),
        (this.aimAngle = t - -2.8707963267948964);
    }),
    this.player.setScale(0.5),
    this.arrows.children.iterate((s) => {
        s.active &&
        (s.update(e, t),
        this.physics.overlap(
            s,
            this.heartsGroup,
            this.arrowHitHeart,
            null,
            this
        ));
    }),
    this.heartsGroup.children.iterate((e) => {
        e.active &&
        this.physics.world.overlap(this.player, e) &&
        this.gameOver();
    }),
    (this.scoreElement.textContent = this.score);
    let i = 0,
    a = 0;
    if (
    (this.cursors.up.isDown ? (a = -1) : this.cursors.down.isDown && (a = 1),
    this.cursors.left.isDown
        ? (i = -1)
        : this.cursors.right.isDown && (i = 1),
    this.spacebar.isDown && e > this.lastFired)
    ) {
    let h = this.arrows.get();
    h &&
        (h.fire(this.mouseX, this.mouseY, this.player.x, this.player.y),
        (this.lastFired = e + 50));
    }
}
}
const config = {
    type: Phaser.WEBGL,
    width: sizes.width,
    height: sizes.height,
    physics: {
    default: "arcade",
    arcade: {
        gravity: {
        y: 0
        }
    }
    },
    scale: {
    mode: Phaser.Scale.RESIZE
    },
    scene: GameCupid
},
game = new Phaser.Game(config);
