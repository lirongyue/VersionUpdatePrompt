"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports["default"] = withVersionCheck;

var _vue = require("vue");

var _versionCheck = require("@/utils/versionCheck");

function ownKeys(object, enumerableOnly) { var keys = Object.keys(object); if (Object.getOwnPropertySymbols) { var symbols = Object.getOwnPropertySymbols(object); if (enumerableOnly) symbols = symbols.filter(function (sym) { return Object.getOwnPropertyDescriptor(object, sym).enumerable; }); keys.push.apply(keys, symbols); } return keys; }

function _objectSpread(target) { for (var i = 1; i < arguments.length; i++) { var source = arguments[i] != null ? arguments[i] : {}; if (i % 2) { ownKeys(source, true).forEach(function (key) { _defineProperty(target, key, source[key]); }); } else if (Object.getOwnPropertyDescriptors) { Object.defineProperties(target, Object.getOwnPropertyDescriptors(source)); } else { ownKeys(source).forEach(function (key) { Object.defineProperty(target, key, Object.getOwnPropertyDescriptor(source, key)); }); } } return target; }

function _defineProperty(obj, key, value) { if (key in obj) { Object.defineProperty(obj, key, { value: value, enumerable: true, configurable: true, writable: true }); } else { obj[key] = value; } return obj; }

function withVersionCheck(WrappedComponent) {
  return {
    name: "WithVersionCheck(".concat(WrappedComponent.name || 'Component', ")"),
    setup: function setup(props, _ref) {
      var attrs = _ref.attrs,
          slots = _ref.slots,
          emit = _ref.emit;
      var lastScriptsSet = (0, _vue.ref)(null);
      var showUpdatePrompt = (0, _vue.ref)(false);
      var checkIntervalMs = 3000;
      var checkTimer = null;

      function areSetsEqual(setA, setB) {
        if (setA.size !== setB.size) return false;
        var _iteratorNormalCompletion = true;
        var _didIteratorError = false;
        var _iteratorError = undefined;

        try {
          for (var _iterator = setA[Symbol.iterator](), _step; !(_iteratorNormalCompletion = (_step = _iterator.next()).done); _iteratorNormalCompletion = true) {
            var item = _step.value;
            if (setB.has(item)) return false;
          }
        } catch (err) {
          _didIteratorError = true;
          _iteratorError = err;
        } finally {
          try {
            if (!_iteratorNormalCompletion && _iterator["return"] != null) {
              _iterator["return"]();
            }
          } finally {
            if (_didIteratorError) {
              throw _iteratorError;
            }
          }
        }

        return true;
      }

      function checkVersion() {
        var currentSet;
        return regeneratorRuntime.async(function checkVersion$(_context) {
          while (1) {
            switch (_context.prev = _context.next) {
              case 0:
                _context.next = 2;
                return regeneratorRuntime.awrap((0, _versionCheck.fetchInlineScriptsSet)());

              case 2:
                currentSet = _context.sent;
                console.log(currentSet);

                if (currentSet) {
                  _context.next = 6;
                  break;
                }

                return _context.abrupt("return");

              case 6:
                if (lastScriptsSet.value) {
                  if (!areSetsEqual(lastScriptsSet.value, currentSet)) {
                    showUpdatePrompt.value = true;
                    clearInterval(checkTimer);
                  }
                } else {
                  lastScriptsSet.value = currentSet;
                }

              case 7:
              case "end":
                return _context.stop();
            }
          }
        });
      }

      function reloadPage() {
        window.location.reload(true);
      }

      (0, _vue.onMounted)(function () {
        checkVersion();
        checkTimer = setInterval(checkVersion, checkIntervalMs);
      });
      (0, _vue.onUnmounted)(function () {
        clearInterval(checkTimer);
      });
      return function () {
        return [(0, _vue.h)(WrappedComponent, _objectSpread({}, attrs, {}, props, {
          on: emit
        }), slots), showUpdatePrompt.value && (0, _vue.h)('div', {
          style: {
            position: 'fixed',
            bottom: '10px',
            right: '10px',
            background: '#fffae6',
            border: '1px solid #f0c36d',
            padding: '12px 20px',
            borderRadius: '4px',
            boxShadow: '0 0 6px rgba(0,0,0,0.15)',
            zIndex: 9999
          }
        }, ['检测到新版本，', (0, _vue.h)('button', {
          onClick: reloadPage,
          style: {
            marginLeft: '10px',
            cursor: 'pointer'
          }
        }, '点击刷新')])];
      };
    }
  };
}