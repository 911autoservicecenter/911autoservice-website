/**
 * Put the Stone River catalog into the shop once, in its own categories.
 */
const seed = require("./stone-river-products.json");
const redisStore = require("./for-sale-store");
const store = require("./shop-store");

const FLAG = "shop:stone-river-seeded:v1";

function alreadyListed(products, item) {
  for (var i = 0; i < products.length; i++) {
    var row = products[i];
    if (!row) continue;
    if (row.id === item.id) return true;
    if (row.handle && item.handle && row.handle === item.handle) return true;
  }
  return false;
}

function withPreviewSeed(products) {
  var list = Array.isArray(products) ? products.slice() : [];
  if (store.redisConfigured()) return list;
  seed.forEach(function (item) {
    if (!item || !item.id || alreadyListed(list, item)) return;
    list.push(item);
  });
  applySwanCreekLabels(list);
  return list;
}

function seedById() {
  var map = {};
  seed.forEach(function (item) {
    if (item && item.id) map[item.id] = item;
  });
  return map;
}

function applySwanCreekLabels(products) {
  var map = seedById();
  var dirty = 0;
  (products || []).forEach(function (row) {
    if (!row || !row.id || !map[row.id]) return;
    var item = map[row.id];
    if (row.title === item.title && row.brand === item.brand && row.category === item.category) return;
    row.title = item.title;
    row.brand = item.brand;
    row.category = item.category;
    row.imageAlt = item.imageAlt;
    if (Array.isArray(row.photos)) {
      row.photos.forEach(function (photo) {
        if (photo) photo.alt = item.title;
      });
    }
    dirty += 1;
  });
  return dirty;
}

async function ensureStoneRiverProducts() {
  if (!store.redisConfigured()) return;
  var redis = redisStore.getRedis();
  if (!redis) return;
  var claimed = await redis.set(FLAG, "1", { nx: true });
  var products = await store.getProducts();
  var added = 0;
  try {
    if (claimed) {
      seed.forEach(function (item) {
        if (!item || !item.id || alreadyListed(products, item)) return;
        products.push(item);
        added += 1;
      });
    }
    var relabeled = applySwanCreekLabels(products);
    if (added || relabeled) await store.saveProducts(products);
  } catch (err) {
    if (claimed) {
      try {
        await redis.del(FLAG);
      } catch (e) {
        /* next catalog load can try the seed again */
      }
    }
    throw err;
  }
}

module.exports = {
  ensureStoneRiverProducts: ensureStoneRiverProducts,
  withPreviewSeed: withPreviewSeed,
};
