"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.VersionNotifierPoll = void 0;

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

var VersionNotifierPoll =
/*#__PURE__*/
function () {
  function VersionNotifierPoll(versionUrl) {
    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

    _classCallCheck(this, VersionNotifierPoll);

    this.url = versionUrl;
    this.currentVersion = options.currentVersion || '';
    this.interval = options.interval || 10000; // 轮询间隔默认 10 秒

    this.timer = null;
    this.onUpdateCallback = null;
  }

  _createClass(VersionNotifierPoll, [{
    key: "start",
    value: function start() {
      var _this = this;

      this.timer = setInterval(function _callee() {
        var res, data;
        return regeneratorRuntime.async(function _callee$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                _context.prev = 0;
                _context.next = 3;
                return regeneratorRuntime.awrap(fetch(_this.url));

              case 3:
                res = _context.sent;
                _context.next = 6;
                return regeneratorRuntime.awrap(res.json());

              case 6:
                data = _context.sent;

                if (data.version && data.version !== _this.currentVersion) {
                  console.log("\uD83D\uDCE2 \u53D1\u73B0\u65B0\u7248\u672C ".concat(data.version));

                  if (_this.onUpdateCallback) {
                    _this.onUpdateCallback(data.version);
                  } else {
                    if (confirm("\u68C0\u6D4B\u5230\u65B0\u7248\u672C ".concat(data.version, "\uFF0C\u662F\u5426\u5237\u65B0\uFF1F"))) {
                      location.reload();
                    }
                  }
                }

                _context.next = 13;
                break;

              case 10:
                _context.prev = 10;
                _context.t0 = _context["catch"](0);
                console.warn('轮询获取版本失败:', _context.t0);

              case 13:
              case "end":
                return _context.stop();
            }
          }
        }, null, null, [[0, 10]]);
      }, this.interval);
    }
  }, {
    key: "onUpdate",
    value: function onUpdate(callback) {
      this.onUpdateCallback = callback;
    }
  }, {
    key: "stop",
    value: function stop() {
      if (this.timer) {
        clearInterval(this.timer);
        this.timer = null;
      }
    }
  }]);

  return VersionNotifierPoll;
}();

exports.VersionNotifierPoll = VersionNotifierPoll;