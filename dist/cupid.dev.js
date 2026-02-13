"use strict";

function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } return _assertThisInitialized(self); }

function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }

function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }

function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); if (superClass) _setPrototypeOf(subClass, superClass); }

function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf || function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }

//GAME
var sizes = {
  width: window.innerWidth,
  height: window.innerHeight
};
var currentRound = 1;

var Heart =
/*#__PURE__*/
function (_Phaser$GameObjects$S) {
  _inherits(Heart, _Phaser$GameObjects$S);

  function Heart(e, t, s, i) {
    var _this;

    _classCallCheck(this, Heart);

    _this = _possibleConstructorReturn(this, _getPrototypeOf(Heart).call(this, e, t, s, "heart")), _this.heartType = i, _this.setTexture("red" === i ? "redHeart" : "heart"), e.physics.world.enable(_assertThisInitialized(_this)), e.add.existing(_assertThisInitialized(_this)), _this.body.setCollideWorldBounds(!0), _this.body.setBounce(1, 1), _this.scene = e, e.physics.add.collider(_assertThisInitialized(_this), e.player, _this.handleCollision.bind(_assertThisInitialized(_this)));
    return _this;
  }

  _createClass(Heart, [{
    key: "handleCollision",
    value: function handleCollision() {
      this.scene.gameOver();
    }
  }, {
    key: "update",
    value: function update(e, t) {
      var s = Phaser.Math.Angle.Between(this.x, this.y, this.scene.player.x, this.scene.player.y);
      this.body.setVelocity(100 * Math.cos(s), 100 * Math.sin(s));
    }
  }]);

  return Heart;
}(Phaser.GameObjects.Sprite);

var Arrow =
/*#__PURE__*/
function (_Phaser$GameObjects$I) {
  _inherits(Arrow, _Phaser$GameObjects$I);

  function Arrow(e) {
    var _this2;

    _classCallCheck(this, Arrow);

    _this2 = _possibleConstructorReturn(this, _getPrototypeOf(Arrow).call(this, e, 0, 0, "arrow")), e.physics.world.enable(_assertThisInitialized(_this2)), e.add.existing(_assertThisInitialized(_this2)), _this2.setOrigin(0.5, 1.5), _this2.body.setCircle(4), _this2.speed = Phaser.Math.GetSpeed(600, 1);
    return _this2;
  }

  _createClass(Arrow, [{
    key: "fire",
    value: function fire(e, t, s, i) {
      this.setActive(!0), this.setVisible(!0), this.setAlpha(0), this.setPosition(s, i), this.setScale(1);
      var a = Phaser.Math.Angle.Between(e, t, s, i) - 0.4;
      this.setRotation(a), this.incX = Math.cos(a), this.incY = Math.sin(a), this.lifespan = 1e3, this.scene.tweens.add({
        targets: this,
        alpha: 1,
        duration: 100,
        ease: "Linear"
      });
    }
  }, {
    key: "update",
    value: function update(e, t) {
      this.body.setCircle(4, this.width / 2 - 4, this.height / 2 - 4), this.body.setCircle().rotation > 60 && (this.body.setCircle().offset.x += 10), this.body.setCircle().rotation > 100 && (this.body.setCircle().offset.x += 15), this.body.setCircle().rotation > 130 && (this.body.setCircle().offset.x += 25, this.body.setCircle().offset.y -= 10), this.body.setCircle().rotation > 150 && (this.body.setCircle().offset.x += 25, this.body.setCircle().offset.y -= 0), this.body.setCircle().rotation > 160 && (this.body.setCircle().offset.x += 25, this.body.setCircle().offset.y += 15), this.body.setCircle().rotation > 170 && (this.body.setCircle().offset.x += 25, this.body.setCircle().offset.y += 5), this.body.setCircle().rotation < -140 && this.body.setCircle().rotation > -180 && (this.body.setCircle().offset.x += 25, this.body.setCircle().offset.y += 25), this.body.setCircle().rotation < -100 && this.body.setCircle().rotation > -140 && (this.body.setCircle().offset.x -= 5, this.body.setCircle().offset.y += 35), this.lifespan -= t, this.x -= this.incX * (this.speed * t), this.y -= this.incY * (this.speed * t), this.lifespan <= 0 && (this.setActive(!1), this.setVisible(!1));
    }
  }]);

  return Arrow;
}(Phaser.GameObjects.Image);

var GameCupid =
/*#__PURE__*/
function (_Phaser$Scene) {
  _inherits(GameCupid, _Phaser$Scene);

  function GameCupid() {
    var _this3;

    _classCallCheck(this, GameCupid);

    _this3 = _possibleConstructorReturn(this, _getPrototypeOf(GameCupid).call(this, "GameCupid"));
    _this3.mouseY = 0;
    _this3.mouseX = 0;
    _this3.isDown = false;
    _this3.lastFired = 0;
    _this3.stats = null;
    _this3.speed = null;
    _this3.player = null;
    _this3.arrows = null;
    _this3.bg = null;
    _this3.bScore = 0;
    _this3.bTime = 60;
    return _this3;
  }

  _createClass(GameCupid, [{
    key: "preload",
    value: function preload() {
      this.load.image("bg", "media/cloud.png"), this.load.image("player", "media/cupid.png"), this.load.image("arrow", "media/arrow.png"), this.load.spritesheet("heart", "media/pink_heart.png", {
        frameWidth: 66,
        frameHeight: 54
      }), this.load.spritesheet("redHeart", "media/red_heart.png", {
        frameWidth: 66,
        frameHeight: 54
      }), this.load.audio("hitSound", "media/pop-heart.mp3");
      this.load.audio("ambient", "media/ambient.mp3");
    }
  }, {
    key: "create",
    value: function create() {
      var _this4 = this;

      // Add your initialization code here
      this.bg = this.add.tileSprite(0, 0, config.width, config.height, "bg");
      this.bg.setOrigin(0, 0);
      this.physics.world.setBounds(0, 0, this.cameras.main.width, this.cameras.main.height);
      this.arrows = this.add.group({
        classType: Arrow,
        maxSize: 4,
        runChildUpdate: true
      });
      this.player = this.add.sprite(this.cameras.main.width / 2, this.cameras.main.height / 2, "player").setDepth(1);
      this.physics.world.enable(this.player);
      this.player.body.setCollideWorldBounds(true);
      this.input.on("pointerdown", function (e) {
        _this4.isDown = true;
        _this4.mouseX = e.x;
        _this4.mouseY = e.y;
      });
      this.input.on("pointermove", function (e) {
        _this4.mouseX = e.x;
        _this4.mouseY = e.y;
      });
      this.input.on("pointerup", function () {
        _this4.isDown = false;
      });
      this.heartsGroup = this.physics.add.group({
        classType: Heart,
        runChildUpdate: true
      });
      this.spawnEvents = [this.time.addEvent({
        delay: 1500,
        callback: this.spawnHeart,
        callbackScope: this,
        loop: true
      }), this.time.addEvent({
        delay: 10000,
        callback: function callback() {
          _this4.time.addEvent({
            delay: 1000,
            callback: _this4.spawnHeart,
            callbackScope: _this4,
            loop: true
          });
        },
        callbackScope: this,
        loop: false
      }), this.time.addEvent({
        delay: 15000,
        callback: function callback() {
          _this4.time.addEvent({
            delay: 800,
            callback: _this4.spawnHeart,
            callbackScope: _this4,
            loop: true
          });
        },
        callbackScope: this,
        loop: false
      }), this.time.addEvent({
        delay: 25000,
        callback: function callback() {
          _this4.time.addEvent({
            delay: 400,
            callback: _this4.spawnHeart,
            callbackScope: _this4,
            loop: true
          });
        },
        callbackScope: this,
        loop: false
      }), this.time.addEvent({
        delay: 30000,
        callback: function callback() {
          _this4.time.addEvent({
            delay: 300,
            callback: _this4.spawnHeart,
            callbackScope: _this4,
            loop: true
          });
        },
        callbackScope: this,
        loop: false
      }), this.time.addEvent({
        delay: 45000,
        callback: function callback() {
          _this4.time.addEvent({
            delay: 100,
            callback: _this4.spawnHeart,
            callbackScope: _this4,
            loop: true
          });
        },
        callbackScope: this,
        loop: false
      })];
      this.physics.add.overlap(this.player, this.heartsGroup, this.handleCollision.bind(this));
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
      this.spacebar = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
      this.rotateLeftKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.Z);
      this.rotateRightKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.X);
      this.hitSound = this.sound.add("hitSound");

      if (!this.ambientSound || !this.ambientSound.isPlaying) {
        this.ambientSound = this.sound.add("ambient", {
          loop: true,
          volume: 0.2
        });
        this.ambientSound.play();
      }

      document.querySelector(".next-round").addEventListener("click", function () {
        _this4.resetGame();

        _this4.isDown = !1;
        _this4.uiNextRoundElement.style.display = "none";
        _this4.overlayBox.style.display = "none";
      });
      document.querySelector(".reset").addEventListener("click", function () {
        document.querySelector(".reset").style.display = "none";

        _this4.resetGame();
      });
    }
  }, {
    key: "resetGame",
    value: function resetGame() {
      this.spawnEvents.forEach(function (event) {
        return event.remove();
      });
      this.heartsGroup.clear(true, true);
      this.player.setPosition(this.cameras.main.width / 2, this.cameras.main.height / 2);
      this.score = 0;
      this.totalTime = 60;
      this.scene.restart();
    }
  }, {
    key: "updateRoundUI",
    value: function updateRoundUI() {
      this.roundCountElement.textContent = currentRound - 1, this.roundNumberElement.textContent = currentRound, this.roundScoreNumberElement.textContent = this.bScore, this.uiNextRoundElement.style.display = "flex", this.overlayBox.style.display = "block";
    }
  }, {
    key: "updateTimer",
    value: function updateTimer() {
      this.totalTime--;
      var e = Math.floor(this.totalTime / 60),
          t = this.totalTime % 60;
      this.timerMinutesElement.textContent = String(e).padStart(2, "0"), this.timerSecondsElement.textContent = ": ".concat(String(t).padStart(2, "0")), this.bTime > this.totalTime && (this.bTime = this.totalTime), this.totalTime <= 0 && this.gameOver();
    }
  }, {
    key: "handleCollision",
    value: function handleCollision() {}
  }, {
    key: "gameOver",
    value: function gameOver() {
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
  }, {
    key: "showHighScore",
    value: function showHighScore() {
      var resetBtn = document.querySelector(".reset");
      resetBtn.style.display = "block";
      currentRound = 1;
      this.score = 0;
      this.bScore = 0;
    }
  }, {
    key: "spawnHeart",
    value: function spawnHeart() {
      var e, t;

      do {
        e = Phaser.Math.Between(0, this.cameras.main.width), t = Phaser.Math.Between(0, this.cameras.main.height);
      } while (300 > Phaser.Math.Distance.Between(e, t, this.player.x, this.player.y));

      var s = this.heartsGroup.get(e, t, Math.floor(10 * Math.random()) > 8 ? "red" : "pink");
      s && (s.body.reset(e, t), s.setAlpha(1), s.setActive(!0), s.setVisible(!0));
    }
  }, {
    key: "arrowHitHeart",
    value: function arrowHitHeart(e, t, s) {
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
        var i = this.add.sprite(t.x, t.y);
        i.play("heartAnimationRed"), this.tweens.add({
          targets: i,
          alpha: 0,
          duration: 500,
          delay: 500,
          onComplete: function onComplete() {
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
        var a = this.add.sprite(t.x, t.y);
        a.play("heartAnimationPink"), this.tweens.add({
          targets: a,
          alpha: 0,
          duration: 500,
          delay: 500,
          onComplete: function onComplete() {
            a.destroy();
          }
        });
      }

      e.setActive(!1), e.setVisible(!1), t.body.destroy(), "red" == t.heartType ? this.score += 5 : this.score += 1, t.setVisible(!1), this.hitSound.play(), this.hitSound.setVolume(0.1);
    }
  }, {
    key: "update",
    value: function update(e, t) {
      var _this5 = this;

      if (this.bg.tilePositionX -= 1, this.isDown && e > this.lastFired) {
        var s = this.arrows.get();
        s && (s.fire(this.mouseX, this.mouseY, this.player.x, this.player.y), this.lastFired = e + 50);
      }

      this.player.setRotation(Phaser.Math.Angle.Between(this.mouseX, this.mouseY, this.player.x, this.player.y) - Math.PI / 2 - 4.870796326794896), this.input.on("pointermove", function (e) {
        var t = Phaser.Math.Angle.Between(_this5.player.x, _this5.player.y, e.x, e.y);
        _this5.player.x = e.x + -100 * Math.cos(t), _this5.player.y = e.y + -100 * Math.sin(t), _this5.aimAngle = t - -2.8707963267948964;
      }), this.player.setScale(0.5), this.arrows.children.iterate(function (s) {
        s.active && (s.update(e, t), _this5.physics.overlap(s, _this5.heartsGroup, _this5.arrowHitHeart, null, _this5));
      }), this.heartsGroup.children.iterate(function (e) {
        e.active && _this5.physics.world.overlap(_this5.player, e) && _this5.gameOver();
      }), this.scoreElement.textContent = this.score;
      var i = 0,
          a = 0;

      if (this.cursors.up.isDown ? a = -1 : this.cursors.down.isDown && (a = 1), this.cursors.left.isDown ? i = -1 : this.cursors.right.isDown && (i = 1), this.spacebar.isDown && e > this.lastFired) {
        var h = this.arrows.get();
        h && (h.fire(this.mouseX, this.mouseY, this.player.x, this.player.y), this.lastFired = e + 50);
      }
    }
  }]);

  return GameCupid;
}(Phaser.Scene);

var config = {
  type: Phaser.WEBGL,
  width: sizes.width,
  height: sizes.height,
  physics: {
    "default": "arcade",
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
//# sourceMappingURL=cupid.dev.js.map
