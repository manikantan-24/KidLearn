/**
 * Akshara Client-Side Router
 * Hash-based routing for SPA — works with Azure Static Hosting
 */

export class Router {
  constructor(routes) {
    this.routes = routes;
    this.current = null;
    this.history = [];
    window.addEventListener('hashchange', () => this._handle());
  }

  init() {
    this._handle();
  }

  navigate(screen, params = {}) {
    const hash = params && Object.keys(params).length
      ? `#${screen}?${new URLSearchParams(params).toString()}`
      : `#${screen}`;
    window.location.hash = hash;
  }

  back() {
    if (this.history.length > 1) {
      this.history.pop();
      const prev = this.history[this.history.length - 1];
      this.navigate(prev.screen, prev.params);
    } else {
      this.navigate('home');
    }
  }

  _handle() {
    const hash = window.location.hash.slice(1) || 'home';
    const [screen, queryString] = hash.split('?');
    const params = queryString ? Object.fromEntries(new URLSearchParams(queryString)) : {};

    if (this.routes[screen]) {
      this.current = { screen, params };
      this.history.push(this.current);
      if (this.history.length > 20) this.history.shift();
      this.routes[screen](params);
    } else {
      this.navigate('home');
    }
  }

  getParams() {
    return this.current?.params || {};
  }
}
