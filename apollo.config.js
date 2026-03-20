module.exports = {
  client: {
    service: {
      name: 'my-backend',
      url: 'http://localhost:3002/graphql',
    },
    includes: ['app/**/*.{ts,tsx}'],
    tagName: 'graphql'
  },
};