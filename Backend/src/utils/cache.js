const NodeCache = require("node-cache");
const tradeCache = new NodeCache({ stdTTL: 300, checkperiod: 60 }); // Cache for 5 minutes

module.exports = tradeCache;
