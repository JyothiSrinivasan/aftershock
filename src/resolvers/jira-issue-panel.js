import Resolver from '@forge/resolver';

const resolver = new Resolver();

// Preserve the starter response without logging user or issue context.
resolver.define('getText', () => {
  return 'Hello, world!';
});

export const handler = resolver.getDefinitions();
