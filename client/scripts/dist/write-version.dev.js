"use strict";

var fs = require('fs');

var path = require('path');

var version = new Date().toISOString();
var filePath = path.resolve(__dirname, '../public/version.json');
fs.writeFileSync(filePath, JSON.stringify({
  version: version
}, null, 2), 'utf-8');
console.log('✅ version.json 已生成:', version);