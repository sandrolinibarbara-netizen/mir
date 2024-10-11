export default defineNuxtPlugin(() => {
  if (typeof window !== 'undefined' && window.Parse) {
    Parse.initialize('kpD3l87Y3eabcqMQFML8NAXvRh05XfyXEuf158sC', 'q2FDR9jcPXNb8EWEko0oxt9gxXnHIuZVTKYpqTVU')
    Parse.serverURL = 'https://parseapi.back4app.com'
  }
})
