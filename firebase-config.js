// Gemeinsame Firebase-Konfiguration für alle Seiten.
// Diese Werte sind öffentlich und dürfen im Code stehen. Geschützt wird die
// Datenbank über die Regeln in database.rules.json (Firebase-Konsole).
const firebaseConfig = {
  apiKey: "AIzaSyAklxn9cIubMhKCePORAVLt49AYW-QwZsw",
  authDomain: "studies-umzuege.firebaseapp.com",
  databaseURL: "https://studies-umzuege-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "studies-umzuege",
  storageBucket: "studies-umzuege.firebasestorage.app",
  messagingSenderId: "697870047127",
  appId: "1:697870047127:web:c5cf0438d9a758558a96d2"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

// Erlaubte Farben für Rabatt-Hinweise (Hintergrund, Text)
const RABATT_FARBEN = [
  "#d1ecf1,#0c5460",
  "#d4edda,#155724",
  "#fff3cd,#856404",
  "#f8d7da,#721c24",
  "#e2d6ff,#4a148c"
];
