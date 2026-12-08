// Gemeinsame Firebase-Konfiguration für alle Seiten.
// Diese Werte sind öffentlich und dürfen im Code stehen. Geschützt wird die
// Datenbank über die Regeln in database.rules.json (Firebase-Konsole).
const firebaseConfig = {
  apiKey: "AIzaSyBNu_uK3SsALV12NZbDi_YhkKwBfaExCOU",
  authDomain: "studies-a1902.firebaseapp.com",
  databaseURL: "https://studies-a1902-default-rtdb.europe-west1.firebasedatabase.app",
  projectId: "studies-a1902",
  storageBucket: "studies-a1902.firebasestorage.app",
  messagingSenderId: "488227703018",
  appId: "1:488227703018:web:81f9ca5ed7e62ecfcb6f93"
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
