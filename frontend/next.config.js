const path = require('path');

/** @type {import('next').NextConfig} */
const nextConfig = {
  // This app lives in a subfolder of the backend repo (which has its own
  // lockfile). Pin the tracing root here so Next doesn't warn about the
  // multiple lockfiles it detects up the tree.
  outputFileTracingRoot: path.join(__dirname),
};

module.exports = nextConfig;
