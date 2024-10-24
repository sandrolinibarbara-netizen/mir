import Parse from 'parse/node.js';

const {appId, jsKey} = useRuntimeConfig();
Parse.initialize('kpD3l87Y3eabcqMQFML8NAXvRh05XfyXEuf158sC', 'q2FDR9jcPXNb8EWEko0oxt9gxXnHIuZVTKYpqTVU', 'AfYJYYF1LHT0Nt7HKAyO7fte1ZqWe1oBkvdvVRhJ');
Parse.serverURL = 'https://parseapi.back4app.com';
export default Parse;