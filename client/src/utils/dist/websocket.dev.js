"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.VersionNotifier = void 0;

function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }

function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, descriptor.key, descriptor); } }

function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); return Constructor; }

var VersionNotifier =
/*#__PURE__*/
function () {
  function VersionNotifier(url) {
    var _this = this;

    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};

    _classCallCheck(this, VersionNotifier);

    this.url = url;
    this.socket = null;
    this.heartbeatInterval = options.heartbeatInterval || 30000; // 心跳频率，默认30秒

    this.reconnectDelay = options.reconnectDelay || 3000; // 重连间隔

    this.maxReconnectAttempts = options.maxReconnectAttempts || 5;
    this.reconnectAttempts = 0;
    this.heartbeatTimer = null;
    this.reconnectTimer = null;
    this.onMessageCallback = null;
    this.isManualClose = false;
    this.lastPongTime = Date.now();
    this.version = 1.0; // 监听网络恢复

    window.addEventListener('online', function () {
      if (!_this.socket || _this.socket.readyState === WebSocket.CLOSED) {
        console.log('网络恢复，尝试重连...');

        _this.reconnect();
      }
    }); // 监听网络连接质量变化（如 WiFi -> 4G）

    if (navigator.connection && typeof navigator.connection.addEventListener === 'function') {
      navigator.connection.addEventListener('change', function () {
        console.log('📶 网络连接状态变更:', navigator.connection);

        _this.adjustHeartbeatInterval();

        if (!_this.socket || _this.socket.readyState === WebSocket.CLOSED) {
          console.log('连接已关闭，尝试重连（网络 change）...');

          _this.reconnect();
        }
      });
    }
  }

  _createClass(VersionNotifier, [{
    key: "connect",
    value: function connect() {
      var _this2 = this;

      if (this.socket && this.socket.readyState === WebSocket.OPEN) {
        console.log('WebSocket已连接');
        return;
      }

      this.socket = new WebSocket(this.url);

      this.socket.onopen = function () {
        console.log('WebSocket连接成功');
        _this2.reconnectAttempts = 0; // ✅ 清零尝试次数

        _this2.adjustHeartbeatInterval();

        _this2.startHeartbeat();
      };

      this.socket.onmessage = function (event) {
        console.log('📩 收到消息:', event.data);
        var data = event.data;

        if (data !== 'pong') {
          data = JSON.parse(data);
          console.log('lai', data.type === 'version');

          if (data.type === 'version' && data.message !== _this2.version) {
            _this2.version = data.message;

            if (confirm("\u65B0\u7248\u672C ".concat(_this2.version, " \u5DF2\u53D1\u5E03\uFF0C\u662F\u5426\u7ACB\u5373\u5237\u65B0\uFF1F"))) {
              window.location.reload();
            }
          }

          if (_this2.onMessageCallback) _this2.onMessageCallback(data);
        } else if (data === 'pong') {
          _this2.lastPongTime = Date.now();
        }
      };

      this.socket.onclose = function () {
        console.warn('❌ WebSocket连接关闭');

        _this2.stopHeartbeat();

        if (!_this2.isManualClose) _this2.reconnect();
      };

      this.socket.onerror = function (error) {
        console.error('⚠️ WebSocket错误:', error);

        _this2.socket.close(); // 触发 onclose

      };
    }
  }, {
    key: "startHeartbeat",
    value: function startHeartbeat() {
      var _this3 = this;

      this.lastPongTime = Date.now();
      this.stopHeartbeat(); // 防止重复定时器

      this.heartbeatTimer = setInterval(function () {
        if (_this3.socket.readyState === WebSocket.OPEN) {
          _this3.socket.send('ping');

          console.log('❤️ 发送心跳 ping');
        } // 检查上次 pong 是否超时（例如 60 秒）


        if (Date.now() - _this3.lastPongTime > 70000) {
          console.warn('心跳超时，尝试重连');

          _this3.reconnect();
        }
      }, this.heartbeatInterval);
    }
  }, {
    key: "stopHeartbeat",
    value: function stopHeartbeat() {
      if (this.heartbeatTimer) {
        clearInterval(this.heartbeatTimer);
        this.heartbeatTimer = null;
      }
    }
  }, {
    key: "adjustHeartbeatInterval",
    value: function adjustHeartbeatInterval() {
      if (!navigator.connection) return;
      var _navigator$connection = navigator.connection,
          rtt = _navigator$connection.rtt,
          downlink = _navigator$connection.downlink;
      console.log("\uD83D\uDCE1 \u5F53\u524D\u7F51\u7EDC rtt: ".concat(rtt, "ms, downlink: ").concat(downlink, "Mbps")); // rtt 表示往返延迟时间（Round Trip Time），单位是毫秒 数值越大，网络越慢
      // downlink 当前估算的下载带宽（单位：Mbps） 数值越小，网络越差

      if (rtt > 500 || downlink < 0.5) {
        console.log('⚠️ 检测到网络较差，延长心跳间隔至 60 秒');
        this.heartbeatInterval = 60000;
      } else {
        console.log('✅ 网络良好，恢复心跳间隔为默认值');
        this.heartbeatInterval = 30000;
      } // 如果已连接，需要重启心跳定时器


      if (this.socket && this.socket.readyState === WebSocket.OPEN) {
        this.startHeartbeat();
      }
    }
  }, {
    key: "reconnect",
    value: function reconnect() {
      var _this4 = this;

      if (!navigator.onLine) {
        console.warn('当前处于离线状态，等待网络恢复后再连接');
        return;
      }

      if (this.reconnectAttempts > this.maxReconnectAttempts) {
        console.warn('🚫 超过最大重连次数');
        return;
      }

      if (this.reconnectTimer) return;
      this.reconnectAttempts++;
      console.log("\uD83D\uDD01 \u5C1D\u8BD5\u7B2C ".concat(this.reconnectAttempts, " \u6B21\u91CD\u8FDE..."));
      this.reconnectTimer = setTimeout(function () {
        _this4.connect();
      }, this.reconnectDelay);
    }
  }, {
    key: "close",
    value: function close() {
      this.isManualClose = true;
      this.stopHeartbeat();

      if (this.socket) {
        this.socket.close();
      }

      clearTimeout(this.reconnectTimer);
    }
  }, {
    key: "send",
    value: function send(message) {
      if (this.socket && this.socket.readyState === WebSocket.OPEN) {
        this.socket.send(typeof message === 'string' ? message : JSON.stringify(message));
      } else {
        console.warn('🚫 WebSocket未连接，无法发送消息');
      }
    }
  }, {
    key: "onMessage",
    value: function onMessage(callback) {
      this.onMessageCallback = callback;
    }
  }, {
    key: "isOpen",
    value: function isOpen() {
      return this.socket && this.socket.readyState === WebSocket.OPEN;
    }
  }]);

  return VersionNotifier;
}();

exports.VersionNotifier = VersionNotifier;