"use strict";

function _typeof(obj) { if (typeof Symbol === "function" && typeof Symbol.iterator === "symbol") { _typeof = function _typeof(obj) { return typeof obj; }; } else { _typeof = function _typeof(obj) { return obj && typeof Symbol === "function" && obj.constructor === Symbol && obj !== Symbol.prototype ? "symbol" : typeof obj; }; } return _typeof(obj); }

var THREE = _interopRequireWildcard(require("https://cdn.skypack.dev/three@0.135.0"));

var _gsap = require("https://cdn.skypack.dev/gsap@3.8.0");

var _GLTFLoader = require("https://cdn.skypack.dev/three@0.135.0/examples/jsm/loaders/GLTFLoader");

function _getRequireWildcardCache() { if (typeof WeakMap !== "function") return null; var cache = new WeakMap(); _getRequireWildcardCache = function _getRequireWildcardCache() { return cache; }; return cache; }

function _interopRequireWildcard(obj) { if (obj && obj.__esModule) { return obj; } if (obj === null || _typeof(obj) !== "object" && typeof obj !== "function") { return { "default": obj }; } var cache = _getRequireWildcardCache(); if (cache && cache.has(obj)) { return cache.get(obj); } var newObj = {}; var hasPropertyDescriptor = Object.defineProperty && Object.getOwnPropertyDescriptor; for (var key in obj) { if (Object.prototype.hasOwnProperty.call(obj, key)) { var desc = hasPropertyDescriptor ? Object.getOwnPropertyDescriptor(obj, key) : null; if (desc && (desc.get || desc.set)) { Object.defineProperty(newObj, key, desc); } else { newObj[key] = obj[key]; } } } newObj["default"] = obj; if (cache) { cache.set(obj, newObj); } return newObj; }

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

var World =
/*#__PURE__*/
function () {
  function World(_ref) {
    var canvas = _ref.canvas,
        width = _ref.width,
        height = _ref.height,
        cameraPosition = _ref.cameraPosition,
        _ref$fieldOfView = _ref.fieldOfView,
        fieldOfView = _ref$fieldOfView === void 0 ? 75 : _ref$fieldOfView,
        _ref$nearPlane = _ref.nearPlane,
        nearPlane = _ref$nearPlane === void 0 ? 0.1 : _ref$nearPlane,
        _ref$farPlane = _ref.farPlane,
        farPlane = _ref$farPlane === void 0 ? 100 : _ref$farPlane;

    _classCallCheck(this, World);

    this.parameters = {
      count: 1500,
      max: 12.5 * Math.PI,
      a: 2,
      c: 4.5
    };
    this.textureLoader = new THREE.TextureLoader();
    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x16000a);
    this.clock = new THREE.Clock();
    this.data = 0;
    this.time = {
      current: 0,
      t0: 0,
      t1: 0,
      t: 0,
      frequency: 0.0005
    };
    this.angle = {
      x: 0,
      z: 0
    };
    this.width = width || window.innerWidth;
    this.height = height || window.innerHeight;
    this.aspectRatio = this.width / this.height;
    this.fieldOfView = fieldOfView;
    this.camera = new THREE.PerspectiveCamera(fieldOfView, this.aspectRatio, nearPlane, farPlane);
    this.camera.position.set(cameraPosition.x, cameraPosition.y, cameraPosition.z);
    this.scene.add(this.camera);
    this.renderer = new THREE.WebGLRenderer({
      canvas: canvas,
      antialias: true
    });
    this.pixelRatio = Math.min(window.devicePixelRatio, 2);
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.setSize(this.width, this.height);
    this.timer = 0;
    this.addToScene();
    this.addButton();
    this.render();
    this.listenToResize();
    this.listenToMouseMove();
  }

  _createClass(World, [{
    key: "start",
    value: function start() {}
  }, {
    key: "render",
    value: function render() {
      this.renderer.render(this.scene, this.camera);
      this.composer && this.composer.render();
    }
  }, {
    key: "loop",
    value: function loop() {
      this.time.elapsed = this.clock.getElapsedTime();
      this.time.delta = Math.min(60, (this.time.current - this.time.elapsed) * 1000);

      if (this.analyser && this.isRunning) {
        this.time.t = this.time.elapsed - this.time.t0 + this.time.t1;
        this.data = this.analyser.getAverageFrequency();
        this.data *= this.data / 2000;
        this.angle.x += this.time.delta * 0.001 * 0.63;
        this.angle.z += this.time.delta * 0.001 * 0.39;
        var justFinished = this.isRunning && !this.sound.isPlaying;

        if (justFinished) {
          this.time.t1 = this.time.t;
          this.audioBtn.disabled = false;
          this.isRunning = false;

          var tl = _gsap.gsap.timeline();

          this.angle.x = 0;
          this.angle.z = 0;
          tl.to(this.camera.position, {
            x: 0,
            z: 4.5,
            duration: 4,
            ease: "expo.in"
          });
          tl.to(this.audioBtn, {
            opacity: function opacity() {
              return 1;
            },
            duration: 1,
            ease: "power1.out"
          });
        } else {
          this.camera.position.x = Math.sin(this.angle.x) * this.parameters.a;
          this.camera.position.z = Math.min(Math.max(Math.cos(this.angle.z) * this.parameters.c, 1.75), 6.5);
        }
      }

      this.camera.lookAt(this.scene.position);

      if (this.heartMaterial) {
        this.heartMaterial.uniforms.uTime.value += this.time.delta * this.time.frequency * (1 + this.data * 0.2);
      }

      if (this.model) {
        this.model.rotation.y -= 0.0005 * this.time.delta * (1 + this.data);
      }

      if (this.snowMaterial) {
        this.snowMaterial.uniforms.uTime.value += this.time.delta * 0.0004 * (1 + this.data);
      }

      this.render();
      this.time.current = this.time.elapsed;
      requestAnimationFrame(this.loop.bind(this));
    }
  }, {
    key: "listenToResize",
    value: function listenToResize() {
      var _this = this;

      window.addEventListener("resize", function () {
        // Update sizes
        _this.width = window.innerWidth;
        _this.height = window.innerHeight; // Update camera

        _this.camera.aspect = _this.width / _this.height;

        _this.camera.updateProjectionMatrix();

        _this.renderer.setSize(_this.width, _this.height);
      });
    }
  }, {
    key: "listenToMouseMove",
    value: function listenToMouseMove() {
      var _this2 = this;

      window.addEventListener("mousemove", function (e) {
        var x = e.clientX;
        var y = e.clientY;

        _gsap.gsap.to(_this2.camera.position, {
          x: _gsap.gsap.utils.mapRange(0, window.innerWidth, 0.2, -0.2, x),
          y: _gsap.gsap.utils.mapRange(0, window.innerHeight, 0.2, -0.2, -y)
        });
      });
    }
  }, {
    key: "addHeart",
    value: function addHeart() {
      var _this3 = this;

      this.heartMaterial = new THREE.ShaderMaterial({
        fragmentShader: document.getElementById("fragmentShader").textContent,
        vertexShader: document.getElementById("vertexShader").textContent,
        uniforms: {
          uTime: {
            value: 0
          },
          uSize: {
            value: 0.2
          },
          uTex: {
            value: new THREE.TextureLoader().load("https://assets.codepen.io/74321/heart.png")
          }
        },
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        transparent: true
      });
      var count = this.parameters.count; //2000

      var scales = new Float32Array(count * 1);
      var colors = new Float32Array(count * 3);
      var speeds = new Float32Array(count);
      var randoms = new Float32Array(count);
      var randoms1 = new Float32Array(count);
      var colorChoices = ["white", "red", "pink", "crimson", "hotpink", "green"];
      var squareGeometry = new THREE.PlaneGeometry(1, 1);
      this.instancedGeometry = new THREE.InstancedBufferGeometry();
      Object.keys(squareGeometry.attributes).forEach(function (attr) {
        _this3.instancedGeometry.attributes[attr] = squareGeometry.attributes[attr];
      });
      this.instancedGeometry.index = squareGeometry.index;
      this.instancedGeometry.maxInstancedCount = count;

      for (var i = 0; i < count; i++) {
        var phi = Math.random() * Math.PI * 2;
        var i3 = 3 * i;
        randoms[i] = Math.random();
        randoms1[i] = Math.random();
        scales[i] = Math.random() * 0.35;
        var colorIndex = Math.floor(Math.random() * colorChoices.length);
        var color = new THREE.Color(colorChoices[colorIndex]);
        colors[i3 + 0] = color.r;
        colors[i3 + 1] = color.g;
        colors[i3 + 2] = color.b;
        speeds[i] = Math.random() * this.parameters.max;
      }

      this.instancedGeometry.setAttribute("random", new THREE.InstancedBufferAttribute(randoms, 1, false));
      this.instancedGeometry.setAttribute("random1", new THREE.InstancedBufferAttribute(randoms1, 1, false));
      this.instancedGeometry.setAttribute("aScale", new THREE.InstancedBufferAttribute(scales, 1, false));
      this.instancedGeometry.setAttribute("aSpeed", new THREE.InstancedBufferAttribute(speeds, 1, false));
      this.instancedGeometry.setAttribute("aColor", new THREE.InstancedBufferAttribute(colors, 3, false));
      this.heart = new THREE.Mesh(this.instancedGeometry, this.heartMaterial);
      console.log(this.heart);
      this.scene.add(this.heart);
    }
  }, {
    key: "addToScene",
    value: function addToScene() {
      this.addModel();
      this.addHeart();
      this.addSnow();
    }
  }, {
    key: "addModel",
    value: function addModel() {
      var _this4 = this;

      return regeneratorRuntime.async(function addModel$(_context) {
        while (1) {
          switch (_context.prev = _context.next) {
            case 0:
              _context.next = 2;
              return regeneratorRuntime.awrap(this.loadObj("https://assets.codepen.io/74321/heart.glb"));

            case 2:
              this.model = _context.sent;
              this.model.scale.set(0.01, 0.01, 0.01);
              this.model.material = new THREE.MeshMatcapMaterial({
                matcap: this.textureLoader.load("https://assets.codepen.io/74321/3.png", function () {
                  _gsap.gsap.to(_this4.model.scale, {
                    x: 0.35,
                    y: 0.35,
                    z: 0.35,
                    duration: 1.5,
                    ease: "Elastic.easeOut"
                  });
                }),
                color: "#ff89aC"
              });
              this.scene.add(this.model);

            case 6:
            case "end":
              return _context.stop();
          }
        }
      }, null, this);
    }
  }, {
    key: "addButton",
    value: function addButton() {
      var _this5 = this;

      this.audioBtn = document.querySelector("button");
      this.audioBtn.addEventListener("click", function () {
        _this5.audioBtn.disabled = true;

        if (_this5.analyser) {
          _this5.sound.play();

          _this5.time.t0 = _this5.time.elapsed;
          _this5.data = 0;
          _this5.isRunning = true;

          _gsap.gsap.to(_this5.audioBtn, {
            opacity: 0,
            duration: 1,
            ease: "power1.out"
          });
        } else {
          _this5.loadMusic().then(function () {
            console.log("music loaded");
          });
        }
      });
    }
  }, {
    key: "loadObj",
    value: function loadObj(path) {
      var loader = new _GLTFLoader.GLTFLoader();
      return new Promise(function (resolve) {
        loader.load(path, function (response) {
          resolve(response.scene.children[0]);
        }, function (xhr) {}, function (err) {
          console.log(err);
        });
      });
    }
  }, {
    key: "loadMusic",
    value: function loadMusic() {
      var _this6 = this;

      return new Promise(function (resolve) {
        var listener = new THREE.AudioListener();

        _this6.camera.add(listener); // create a global audio source


        _this6.sound = new THREE.Audio(listener);
        var audioLoader = new THREE.AudioLoader();
        audioLoader.load("https://assets.codepen.io/74321/ukulele.mp3", function (buffer) {
          _this6.sound.setBuffer(buffer);

          _this6.sound.setLoop(false);

          _this6.sound.setVolume(0.5);

          _this6.sound.play();

          _this6.analyser = new THREE.AudioAnalyser(_this6.sound, 32); // get the average frequency of the sound

          var data = _this6.analyser.getAverageFrequency();

          _this6.isRunning = true;
          _this6.t0 = _this6.time.elapsed;
          resolve(data);
        }, function (progress) {
          _gsap.gsap.to(_this6.audioBtn, {
            opacity: function opacity() {
              return 1 - progress.loaded / progress.total;
            },
            duration: 1,
            ease: "power1.out"
          });
        }, function (error) {
          console.log(error);
        });
      });
    }
  }, {
    key: "addSnow",
    value: function addSnow() {
      var _this7 = this;

      this.snowMaterial = new THREE.ShaderMaterial({
        fragmentShader: document.getElementById("fragmentShader1").textContent,
        vertexShader: document.getElementById("vertexShader1").textContent,
        uniforms: {
          uTime: {
            value: 0
          },
          uSize: {
            value: 0.3
          },
          uTex: {
            value: new THREE.TextureLoader().load("https://assets.codepen.io/74321/heart.png")
          }
        },
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        transparent: true
      });
      var count = 550;
      var scales = new Float32Array(count * 1);
      var colors = new Float32Array(count * 3);
      var phis = new Float32Array(count);
      var randoms = new Float32Array(count);
      var randoms1 = new Float32Array(count);
      var colorChoices = ["red", "pink", "hotpink", "green"];
      var squareGeometry = new THREE.PlaneGeometry(1, 1);
      this.instancedGeometry = new THREE.InstancedBufferGeometry();
      Object.keys(squareGeometry.attributes).forEach(function (attr) {
        _this7.instancedGeometry.attributes[attr] = squareGeometry.attributes[attr];
      });
      this.instancedGeometry.index = squareGeometry.index;
      this.instancedGeometry.maxInstancedCount = count;

      for (var i = 0; i < count; i++) {
        var phi = (Math.random() - 0.5) * 10;
        var i3 = 3 * i;
        phis[i] = phi;
        randoms[i] = Math.random();
        randoms1[i] = Math.random();
        scales[i] = Math.random() * 0.35;
        var colorIndex = Math.floor(Math.random() * colorChoices.length);
        var color = new THREE.Color(colorChoices[colorIndex]);
        colors[i3 + 0] = color.r;
        colors[i3 + 1] = color.g;
        colors[i3 + 2] = color.b;
      }

      this.instancedGeometry.setAttribute("phi", new THREE.InstancedBufferAttribute(phis, 1, false));
      this.instancedGeometry.setAttribute("random", new THREE.InstancedBufferAttribute(randoms, 1, false));
      this.instancedGeometry.setAttribute("random1", new THREE.InstancedBufferAttribute(randoms1, 1, false));
      this.instancedGeometry.setAttribute("aScale", new THREE.InstancedBufferAttribute(scales, 1, false));
      this.instancedGeometry.setAttribute("aColor", new THREE.InstancedBufferAttribute(colors, 3, false));
      this.snow = new THREE.Mesh(this.instancedGeometry, this.snowMaterial);
      this.scene.add(this.snow);
    }
  }]);

  return World;
}();

var world = new World({
  canvas: document.querySelector("canvas.webgl"),
  cameraPosition: {
    x: 0,
    y: 0,
    z: 4.5
  }
});
world.loop();
//# sourceMappingURL=music.dev.js.map
