self.addEventListener("push", function (event) {
  let data = {
    title: "Notification",
    body: "You have a new messag",
    url: "/",
  };
  if (event.data) {
    try {
      data = event.data.json();
    } catch (e) {
      data = { title: "Notification", body: event.data.text(), url: "/" };
    }
  }

  const options = {
    body: data.body,
    data: { url: data.url },
    requireInteraction: true, // 🔥 garde la popup visible
    icon: "/favicon.svg", // optionnel
    badge: "/bboxx.png", // optionnel
  };

  event.waitUntil(self.registration.showNotification(data.title, options));
});

self.addEventListener("notificationclick", function (event) {
  event.notification.close();
  const url =
    event.notification.data && event.notification.data.url
      ? event.notification.data.url
      : "/";
  event.waitUntil(
    clients
      .matchAll({ type: "window", includeUncontrolled: true })
      .then(function (clientList) {
        for (const client of clientList) {
          if (client.url === url && "focus" in client) {
            return client.focus();
          }
        }
        if (clients.openWindow) {
          return clients.openWindow(url);
        }
      })
  );
});
