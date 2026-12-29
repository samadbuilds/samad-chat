// Runs in the background so the phone can show notifications
self.addEventListener("notificationclick", event => {
  event.notification.close();   // tapping it closes the notification
  event.waitUntil(clients.matchAll({ type: "window" }).then(open =>
    open.length ? open[0].focus() : clients.openWindow("./")));
});
