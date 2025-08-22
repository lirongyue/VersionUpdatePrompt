"use strict";

Object.defineProperty(exports, "__esModule", {
  value: true
});
exports.fetchInlineScriptsSet = fetchInlineScriptsSet;

function fetchInlineScriptsSet() {
  var html, scriptRegex, scripts, match;
  return regeneratorRuntime.async(function fetchInlineScriptsSet$(_context) {
    while (1) {
      switch (_context.prev = _context.next) {
        case 0:
          _context.prev = 0;
          _context.next = 3;
          return regeneratorRuntime.awrap(fetch('/').then(function (res) {
            return res.text();
          }));

        case 3:
          html = _context.sent;
          scriptRegex = /<script(?:\s+[^>]*)?>(.*?)<\/script\s*>/gi;
          scripts = [];
          console.log(html.match(scriptRegex));

          while ((match = scriptRegex.exec(html)) !== null) {
            scripts.push(match[1].trim());
          }

          return _context.abrupt("return", new Set(scripts));

        case 11:
          _context.prev = 11;
          _context.t0 = _context["catch"](0);
          console.error('版本检测获取首页失败:', _context.t0);
          return _context.abrupt("return", null);

        case 15:
        case "end":
          return _context.stop();
      }
    }
  }, null, null, [[0, 11]]);
}