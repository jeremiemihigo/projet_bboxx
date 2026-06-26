// helper to subscribe user to push and send subscription to server

import axios from "axios";
import { config, lien } from "static/Lien";

// utility -- convert base64 public key to Uint8Array
function urlBase64ToUint8Array(base64String) {
  const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
  const base64 = (base64String + padding).replace(/-/g, "+").replace(/_/g, "/");
  const rawData = atob(base64);
  const outputArray = new Uint8Array(rawData.length);
  for (let i = 0; i < rawData.length; ++i) {
    outputArray[i] = rawData.charCodeAt(i);
  }
  return outputArray;
}
const PUBLIC_VAPID_KEY =
  "BJmdGa5g1frdX2pWmftbQrBrcnALNgajKoML9GCxqVxSceJQYsooXwlM_4fMZTUoERx8IyoSDMBbtJFzXZLXDU0"; // update after generating

export async function askPermissionAndSubscribe() {
  if (!("serviceWorker" in navigator))
    throw new Error("Service worker not supported");
  if (!("PushManager" in window)) throw new Error("Push not supported");

  if (Notification.permission === "denied") {
    throw new Error("Notifications blocked");
  }

  if (Notification.permission === "default") {
    const permission = await Notification.requestPermission();
    if (permission !== "granted")
      throw new Error("Notification permission not granted");
  }
  const registration = await navigator.serviceWorker.ready;

  const existing = await registration.pushManager.getSubscription();
  if (existing) return existing;

  return await registration.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToUint8Array(PUBLIC_VAPID_KEY),
  });
}
export async function ensureSubscription() {
  const swReg = await navigator.serviceWorker.ready;
  // let sub = await swReg.pushManager.getSubscription();
  // console.log(sub);

  // Récupère la clé publique VAPID depuis le serveur
  const sub = await swReg.pushManager.subscribe({
    userVisibleOnly: true,
    applicationServerKey: urlBase64ToUint8Array(PUBLIC_VAPID_KEY),
  });
  await axios
    .post(
      lien + "/savedSubscription",
      {
        sub,
      },
      config,
    )
    .then((result) => {
      if (result.status === 200) {
        alert("Notification activated successfully ");
      }
    });
}
