import Parse from 'parse/node.js';

const {appId, jsKey} = useRuntimeConfig();
Parse.initialize('2wSH4Fx4xEl8eMbqkYK7aTPPARU7JZVXRScBGyTP', 'L0kXltU27MzcmCMiHhBgxzICOhX0XGO69G6lTVVx', '3IbgrRrqgROx6BIeLLFJXR38D2YsIqYCOTBHHDys');
Parse.serverURL = 'https://parseapi.back4app.com';
export default Parse;