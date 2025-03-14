import Parse from 'parse/node.js';

Parse.initialize(process.env.NUXT_PUBLIC_APP_ID, process.env.NUXT_PUBLIC_JS_KEY, process.env.NUXT_MASTER);
Parse.serverURL = 'https://parseapi.back4app.com';
export default Parse;