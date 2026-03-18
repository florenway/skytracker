import NodeCache from 'node-cache';

class CacheUtil {
  constructor() {
    this.cache = new NodeCache({ stdTTL: 600 }); // 10 minutes default TTL
  }

  get(key) {
    return this.cache.get(key);
  }

  set(key, value, ttl = 600) {
    return this.cache.set(key, value, ttl);
  }

  del(key) {
    return this.cache.del(key);
  }

  flush() {
    return this.cache.flushAll();
  }
}

// Создаем экземпляр и экспортируем как default
const cacheUtil = new CacheUtil();
export default cacheUtil;

