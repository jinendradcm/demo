const axios = require("axios");

class WebshareProxyManager {
  constructor(apiKey) {
    this.apiKey = apiKey;
    this.baseUrl = "https://proxy.webshare.io/api/v2";
    this.proxyCache = [];
    this.used = new Set();
    this.failed = new Set();
  }

  async loadProxies() {
    if (this.proxyCache.length) return;

    const res = await axios.get(`${this.baseUrl}/proxy/list/`, {
      headers: { Authorization: `Token ${this.apiKey}` },
      params: { page_size: 100 },
    });

    this.proxyCache = res.data.results;
  }

  async getProxy() {
    await this.loadProxies();

    const available = this.proxyCache.filter((p) => {
      const key = `${p.proxy_address}:${p.port}`;
      return !this.used.has(key) && !this.failed.has(key);
    });

    if (!available.length) {
      this.used.clear();
      return this.getProxy();
    }

    const proxy = available[Math.floor(Math.random() * available.length)];

    const key = `${proxy.proxy_address}:${proxy.port}`;
    this.used.add(key);

    return {
      server: `http://${proxy.proxy_address}:${proxy.port}`,
      username: proxy.username,
      password: proxy.password,
      key,
    };
  }

  markFailed(proxy) {
    if (proxy) this.failed.add(proxy.key);
  }
}

module.exports = WebshareProxyManager;
