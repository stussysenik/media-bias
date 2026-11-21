const { getDefaultConfig } = require('expo/metro-config');
const path = require('path');

const projectRoot = __dirname;
const workspaceRoot = path.resolve(projectRoot, '../..');

const config = getDefaultConfig(projectRoot);

config.watchFolders = [workspaceRoot];
config.resolver.nodeModulesPaths = [
  path.resolve(projectRoot, 'node_modules'),
  path.resolve(workspaceRoot, 'node_modules'),
];
config.resolver.disableHierarchicalLookup = true;
config.resolver.extraNodeModules = {
  '@parallax/design': path.resolve(workspaceRoot, 'packages/design/src'),
  '@parallax/domain': path.resolve(workspaceRoot, 'packages/domain/src'),
  '@parallax/data': path.resolve(workspaceRoot, 'packages/data/src'),
};

module.exports = config;
