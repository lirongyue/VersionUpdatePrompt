"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.VersionNotifierSSE = void 0;

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

var VersionNotifierSSE =
/*#__PURE__*/
function () {
  function VersionNotifierSSE(url) {
    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

    _classCallCheck(this, VersionNotifierSSE);

    this.url = url;
    this.currentVersion = options.currentVersion || '';
    this.onUpdateCallback = null;
    this.evtSource = null;
  }

  _createClass(VersionNotifierSSE, [{
    key: "connect",
    value: function connect() {
      var _this = this;

      if (!window.EventSource) {
        console.warn('当前浏览器不支持 EventSource / SSE');
        return;
      }

      this.evtSource = new EventSource(this.url);

      this.evtSource.onmessage = function (event) {
        try {
          var data = JSON.parse(event.data);

          if (data.version && data.version !== _this.currentVersion) {
            console.log("\uD83D\uDCA1 \u68C0\u6D4B\u5230\u65B0\u7248\u672C: ".concat(data.version));

            if (_this.onUpdateCallback) {
              _this.onUpdateCallback(data.version);
            } else {
              if (confirm("\u53D1\u73B0\u65B0\u7248\u672C ".concat(data.version, "\uFF0C\u662F\u5426\u5237\u65B0\u9875\u9762\uFF1F"))) {
                location.reload();
              }
            }
          }
        } catch (error) {
          console.error('解析SSE消息失败:', error);
        }
      };

      this.evtSource.onerror = function (err) {
        console.error('SSE连接错误:', err);
      };
    }
  }, {
    key: "onUpdate",
    value: function onUpdate(callback) {
      this.onUpdateCallback = callback;
    }
  }, {
    key: "close",
    value: function close() {
      if (this.evtSource) {
        this.evtSource.close();
      }
    }
  }]);

  return VersionNotifierSSE;
}();

exports.VersionNotifierSSE = VersionNotifierSSE;