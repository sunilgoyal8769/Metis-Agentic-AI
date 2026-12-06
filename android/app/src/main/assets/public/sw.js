/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-43e44e5a'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "registerSW.js",
    "revision": "1872c500de691dce40960bb85481de07"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "e517aee71a25fd33d831610871f5b7b1"
  }, {
    "url": "pwa-512x512.png",
    "revision": "87b4fb0b2750a7a81312f78133c1e7e9"
  }, {
    "url": "pwa-192x192.png",
    "revision": "5f5166ee8cc4e88f2d8ac68c6b0ab1ba"
  }, {
    "url": "index.html",
    "revision": "d3d72ca7d185e29331ac5993fdf0aaa2"
  }, {
    "url": "icon.svg",
    "revision": "c59d74fc61f85d8d0a733e8537802b78"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "b52e7ac222e56e43f7d3ccbd0a94bf52"
  }, {
    "url": "assets/index-C3jvv7tI.js",
    "revision": null
  }, {
    "url": "assets/index-5_9W7ml8.css",
    "revision": null
  }, {
    "url": "apple-touch-icon.png",
    "revision": "b52e7ac222e56e43f7d3ccbd0a94bf52"
  }, {
    "url": "icon.svg",
    "revision": "c59d74fc61f85d8d0a733e8537802b78"
  }, {
    "url": "pwa-192x192.png",
    "revision": "5f5166ee8cc4e88f2d8ac68c6b0ab1ba"
  }, {
    "url": "pwa-512x512.png",
    "revision": "87b4fb0b2750a7a81312f78133c1e7e9"
  }, {
    "url": "pwa-maskable-512x512.png",
    "revision": "e517aee71a25fd33d831610871f5b7b1"
  }, {
    "url": "manifest.webmanifest",
    "revision": "15467c31b8ef8c8e02e963ccb6eb24d5"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html"), {
    denylist: [/^\/api\//, /^\/downloads\//]
  }));
  workbox.registerRoute(/^\/(api|downloads)\/.*/i, new workbox.NetworkOnly(), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.googleapis\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "google-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');
  workbox.registerRoute(/^https:\/\/fonts\.gstatic\.com\/.*/i, new workbox.CacheFirst({
    "cacheName": "gstatic-fonts-cache",
    plugins: [new workbox.ExpirationPlugin({
      maxEntries: 10,
      maxAgeSeconds: 31536000
    }), new workbox.CacheableResponsePlugin({
      statuses: [0, 200]
    })]
  }), 'GET');

}));
