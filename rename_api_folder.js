const fs = require('fs');
const path = require('path');

const root = path.resolve('src/app/api/cart/[cartId]/items');
const oldPath = path.join(root, 'itemsId');
const newPath = path.join(root, '[itemId]');

console.log('oldPath', oldPath);
console.log('newPath', newPath);
fs.renameSync(oldPath, newPath);
console.log('renamed successfully');
