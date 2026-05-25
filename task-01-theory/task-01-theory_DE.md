# Aufgabe 01 - Theorie

Füge deine Antworten unter den Fragen in dieser Datei hinzu. Zum Beispiel:

```
- Frage 0: Welcher Befehl wird verwendet, um eine leere Datei im Terminal zu erstellen?
- Antwort: `touch filename.txt`
```

Wenn du dir bei einer Antwort nicht sicher bist, schreibe, was du über das Thema weißt oder was du versucht hast, um es zu lösen.

## Fragen

- Frage 1: Was bedeutet "Polling"? Gib ein Beispiel für Polling im Programmierkontext.

<!-- - Antwort: Polling bedeutet, dass ein Client in regelmäßigen Abständen den Server fragt, 
ob neue Daten vorhanden sind.

Beispiel: Jede 5 Sekunden wird eine Anfrage an den Server geschickt:
setInterval(() => {
  fetch("/api/messages").then(res => res.json()).then(data => console.log(data));
}, 5000); -->

- Frage 2: Erkläre, was GitHub Webhooks sind, wie sie funktionieren und gib ein Beispiel, wie sie verwendet werden können.

<!-- - Antwort: GitHub Webhooks sind automatische HTTP-Anfragen, die GitHub an eine URL sendet, 
wenn ein bestimmtes Ereignis passiert (z.B. ein Push oder Pull Request).

Beispiel: Wenn jemand Code pusht, sendet GitHub eine POST-Anfrage an 
https://meinserver.com/webhook — der Server kann dann automatisch 
einen Deploy starten. -->

- Frage 3: Erkläre diesen Befehl: `docker run --name some-nginx -d -p 9999:80 nginx`

<!-- - Antwort: Dieser Befehl startet einen Docker-Container mit folgenden Optionen:
- --name some-nginx → Der Container heißt "some-nginx"
- -d → Der Container läuft im Hintergrund (detached mode)
- -p 9999:80 → Port 9999 des Hosts wird auf Port 80 im Container weitergeleitet
- nginx → Das verwendete Docker-Image ist nginx -->

- Frage 4: Erkläre, was Unit Testing ist.

<!-- - Antwort: Unit Testing bedeutet, einzelne kleine Einheiten des Codes (z.B. eine Funktion) 
isoliert zu testen, um sicherzustellen, dass sie korrekt funktionieren.

Beispiel: Testen ob calculateDiscount(100, 20) den Wert 80 zurückgibt. -->

- Frage 5: Erkläre, was End-to-End (e2e) Testing ist.

<!-- - Antwort: E2E Testing testet die gesamte Anwendung von Anfang bis Ende, so wie ein 
echter Benutzer sie verwenden würde — vom Browser bis zur Datenbank.

Beispiel: Ein Test öffnet die Website, füllt ein Formular aus, 
klickt auf "Absenden" und prüft ob die Erfolgsmeldung erscheint. -->

- Frage 6: Was sind typische Anwendungsfälle für GitHub Actions?

<!-- - Antwort: Typische Anwendungsfälle für GitHub Actions:
- Automatisches Ausführen von Tests bei jedem Push (CI)
- Automatisches Deployen der Anwendung nach einem Merge (CD)
- Code-Formatierung und Linting automatisch prüfen
- Automatisches Erstellen von Releases und Changelogs -->

- Frage 7: Was ist der Unterschied zwischen dem Deployen einer Anwendung auf einem VPS und auf einem Dienst wie render.com?

<!-- - Antwort: VPS (z.B. DigitalOcean):
- Man hat volle Kontrolle über den Server
- Man muss selbst alles konfigurieren (Node, nginx, SSL, etc.)
- Mehr Aufwand, aber flexibler und günstiger bei großen Projekten

render.com:
- Managed Service — die Infrastruktur wird automatisch verwaltet
- Einfacher zu nutzen, kein manuelles Konfigurieren nötig
- Teurer bei größeren Projekten, aber ideal für schnelles Deployen -->
