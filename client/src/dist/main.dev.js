"use strict";

var _vue = require("vue");

var _App = _interopRequireDefault(require("./App.vue"));

var _withVersionCheck = _interopRequireDefault(require("@/utils/withVersionCheck"));

function _interopRequireDefault(obj) { return obj && obj.__esModule ? obj : { "default": obj }; }

var AppWithVersionCheck = (0, _withVersionCheck["default"])(_App["default"]);
(0, _vue.createApp)({
  render: function render() {
    return (0, _vue.h)(AppWithVersionCheck);
  }
}).mount('#app');