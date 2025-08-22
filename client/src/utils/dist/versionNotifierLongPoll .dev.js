"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.VersionNotifierLongPoll = void 0;

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

var VersionNotifierLongPoll =
/*#__PURE__*/
function () {
  function VersionNotifierLongPoll(versionUrl) {
    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

    _classCallCheck(this, VersionNotifierLongPoll);

    this.url = versionUrl;
    this.currentVersion = options.currentVersion || '';
    this.onUpdateCallback = null;
    this.isRunning = false;
    this._timeoutId = null;
    this.baseRetryDelay = options.retryDelay || 3000; // 初始重试间隔

    this.maxRetryDelay = options.maxRetryDelay || 60000; // 最大重试间隔，默认1分钟

    this.retryDelay = this.baseRetryDelay; // 当前重试间隔
  }

  _createClass(VersionNotifierLongPoll, [{
    key: "start",
    value: function start() {
      if (this.isRunning) return; // 防止重复启动

      this.isRunning = true;
      this.poll();
    }
  }, {
    key: "stop",
    value: function stop() {
      this.isRunning = false;

      if (this._timeoutId) {
        clearTimeout(this._timeoutId);
        this._timeoutId = null;
      }
    }
  }, {
    key: "poll",
    value: function poll() {
      var _this = this;

      var res, data;
      return regeneratorRuntime.async(function poll$(_context) {
        while (1) {
          switch (_context.prev = _context.next) {
            case 0:
              if (this.isRunning) {
                _context.next = 2;
                break;
              }

              return _context.abrupt("return");

            case 2:
              _context.prev = 2;
              _context.next = 5;
              return regeneratorRuntime.awrap(fetch("".concat(this.url, "?version=").concat(this.currentVersion), {
                method: 'GET',
                cache: 'no-cache'
              }));

            case 5:
              res = _context.sent;
              _context.next = 8;
              return regeneratorRuntime.awrap(res.json());

            case 8:
              data = _context.sent;
              console.log('data', data);

              if (data.update && data.version !== this.currentVersion) {
                console.log('📢 检测到新版本：', data.version);
                this.currentVersion = data.version;

                if (this.onUpdateCallback) {
                  this.onUpdateCallback(data.version);
                }
              } // 成功后重置重试间隔


              this.retryDelay = this.baseRetryDelay;
              _context.next = 18;
              break;

            case 14:
              _context.prev = 14;
              _context.t0 = _context["catch"](2);
              console.warn('长轮询失败，稍后重试:', _context.t0); // 失败后指数增加重试间隔（最多到最大值）

              this.retryDelay = Math.min(this.retryDelay * 2, this.maxRetryDelay);

            case 18:
              // 无论成功与否都继续轮询
              this._timeoutId = setTimeout(function () {
                return _this.poll();
              }, this.retryDelay);

            case 19:
            case "end":
              return _context.stop();
          }
        }
      }, null, this, [[2, 14]]);
    }
  }, {
    key: "onUpdate",
    value: function onUpdate(callback) {
      this.onUpdateCallback = callback;
    }
  }]);

  return VersionNotifierLongPoll;
}();

exports.VersionNotifierLongPoll = VersionNotifierLongPoll;