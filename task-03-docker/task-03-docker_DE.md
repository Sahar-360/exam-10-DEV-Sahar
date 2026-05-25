# Aufgabe 03 - Docker

## Teil 1

Untersuche https://hub.docker.com/r/wernight/funbox und führe die folgenden Schritte aus:

1. Starte die neueste Version von wernight/funbox, speziell die `bb` Option, und füge unten einen Screenshot davon ein, wie es läuft.
<img src ="Bild-01.png" > 
```
Dein Screenshot hier




```

2. Wie kannst Du den Container mit einem benutzerdefinierten Namen starten?

```
Dein Befehl hier
```

3. Wie kannst Du den Container im abgetrennten Modus starten?

```
Dein Befehl hier
```

4. Exportiere den laufenden Container in eine Tarball-Datei mit dem Namen `out.tar` und füge sie in diesen Ordner ein.

## Teil 2

Untersuche https://hub.docker.com/r/sevenajay/mario und führe die folgenden Schritte aus:

1. Starte die neueste Version des Mario-Containers und füge die Ausgabe von `docker ps` und `docker logs <container_id>` ein.

```
Deine Ausgabe hier
```

2. Füge einen Screenshot deines Browsers hinzu, der das Spiel zeigt.

```
Dein Screenshot hier
```

3. Sieh dir die Logs des laufenden Images an und füge die Ausgabe unten ein.

```
Deine Ausgabe hier
```

4. Führe `bash` im Container aus und liste den Inhalt des Verzeichnisses `/usr/src/app`. Liste danach den Inhalt des Verzeichnisses `/usr/share/nginx/html` und füge die Ausgabe unten ein.

```
Deine Ausgabe hier
```

## Teil 3

1. Untersuche die Terminalausgabe unten und erkläre sie mit deinen eigenen Worten.

```
$ docker ps -a
CONTAINER ID   IMAGE                      COMMAND                   CREATED             STATUS                         PORTS                  NAMES
72485f3b1565   sevenajay/mario            "/docker-entrypoint.…"    2 minutes ago       Created                                               mariogame
20787e3e8ced   sevenajay/mario            "/docker-entrypoint.…"    About an hour ago   Up About an hour               0.0.0.0:8080->80/tcp   magical_einstein
8feb557f9434   docker/doodle              "/halloween"              About an hour ago   Exited (0) About an hour ago                          halloweenthingy
3bcb0e1020cf   docker/doodle              "/halloween"              About an hour ago   Exited (0) About an hour ago                          sweet_borg
fa7b2b8f7669   docker/doodle:halloween    "/halloween"              2 hours ago         Exited (0) 2 hours ago                                gifted_khayyam
3063f34ddf8e   dyego/snake-game           "/bin/sh -c \"./_bin/…"   2 hours ago         Exited (0) 2 hours ago                                funny_mccarthy
```

```
Deine Erklärung hier
```

2. Untersuche die Terminalausgabe unten und erkläre sie mit deinen eigenen Worten.

```
$ docker images
REPOSITORY            TAG             IMAGE ID       CREATED         SIZE
catthehacker/ubuntu   act-latest      0fbcdbe238bf   7 weeks ago     1.47GB
sevenajay/mario       latest          44dcd621b327   13 months ago   215MB
docker/doodle         halloween       72362695dd27   5 years ago     4.28MB
docker/doodle         halloween2019   72362695dd27   5 years ago     4.28MB
docker/doodle         latest          72362695dd27   5 years ago     4.28MB
dyego/snake-game      latest          97b9447a34ec   7 years ago     300MB
```
