
# Psych-OS-Ocial

Psych-OS-Ocial ist ein unabhängiges Lernprojekt von Studierenden für Studierende des Bachelorstudiengangs Psychologie an der Universität Osnabrück. Die Website soll das Lernen unterstützen und die Lehrveranstaltungen ergänzen.

Psych-OS-Ocial ist *kein* offizielles Angebot der Universität Osnabrück. Die Website und ihre Inhalte sind weder mit der Universität noch mit den Lehrenden abgestimmt. Es gibt *keinen* Anspruch darauf, dass die Inhalte vollständig, klausurrelevant oder richtig sind. Nutze sie nur ergänzend, zum Beispiel um blinde Flecke aufzudecken, und melde hilfreiche Korrekturen. Es liegt an uns Studierenden, sie zu erweitern, zu korrigieren und zu pflegen, siehe "Mitwirken".

## Mitwirken - für Studierende

Alle Nutzer:innen dieser Website (auch du!) sind inständig darum gebeten, jeden inhaltlichen Fehler zu melden. Darüber hinaus funktioniert dieses Projekt nur dann gut, wenn ein paar Studierende neue Inhalte kreieren. Selbst eine einzelne Übungsfrage hilft, wenn viele mitmachen, und ein Themenwunsch ist sehr wichtiges Feedback. Hierzu bitte eine E-Mail senden an `rgolueke@uni-osnabrueck.de`; idealerweise beginnt der Betreff mit "[psych-os-ocial]".

Wenn du Material einreichst, verwende bitte nur eigene Inhalte, also keine 1:1 Kopien von Vorlesungen oder Gedächtnisprotokolle.

Falls ihr euch mehr involvieren wollt, teilt mir das ebenso per E-Mail mit. Ich halte die Erstellung von Lernmaterial für eine sehr fundierte Prüfungsvorbereitung und empfehle sie gerne. Nebenbei ist das auch eine Gelegenheit Programmiererfahrung zu sammeln, wobei ich gerne unterstütze. Im Idealfall wird das hier etwas Größeres und die Kollaboration geschieht über GitHub und nicht per E-Mail, aber wir starten klein.

Wo die Reise dieses Projekts hinführt, ob sie dank viel hochwertiger Inhalte und andauernder Pflege über mehrere Semester Bestand hat, liegt in den Händen der aller Studierender, inklusive dir.

Danke, dass du bis hier hin gelesen hast und nun viel Erfolg beim Lernen!

## Danke - an die Universität und ihre Lehrenden

Hier nochmals die Betonung, dass dieses Projekt weder mit der Universität noch mit den Lehrenden abgestimmt ist. Diese Website ist aus Dankbarkeit entstanden und dem Bedürfnis etwas zurückzugeben. Die in vielerlei Hinsicht exzellente Lehre soll hierdurch ergänzt werden.

Wir sind überaus dankbar an der Universität Osnabrück studieren zu dürfen. Wir schätzen diese fürsorgliche und angenehme Lernatmosphäre, das aufmerksame und hilfreiche (Lehr-)Personal, sowie die sorgsam aufbereiteten Lerninhalte.

Falls Sie als Dozent:in oder Rechteinhaber:in Kritik jeglicher Art haben, können Sie das per E-Mail melden an `rgolueke@uni-osnabrueck.de`. Insbesondere falls Sie ihr Urheberrecht verletzt sehen, namentlich genannt werden wollen oder im Gegensatz unbeabsichtigte Referenzen entfernt haben wollen, bitte ich Sie um Nachsicht und eine Chance das zu korrigieren. Wir werden jede Wünsche befolgen, falls Sie Ihre Veranstaltung hier gar nicht abgebildet haben wollen, oder Material offiziell verwenden wollen.

## Unterstützung

Wer das Projekt unterstützen möchte, kann freiwillig an die Fachschaft [FSPsychOS](https://www.uni-osnabrueck.de/fb8/psychologie/institut/fachschaft) spenden. Eine Spende ist weder Voraussetzung für die Nutzung noch Bedingung dieser Lizenz.

## Lizenz

Für Projektinhalte gilt, sofern nichts anderes angegeben ist, CC0 1.0. Details und Ausnahmen stehen in der [Lizenzdatei](./licence.md).

## Website lokal bauen

Voraussetzung ist eine aktuelle Node.js-Version. Abhängigkeiten installieren und die Website erzeugen:

```sh
npm install
npm run build
```

Die Ergebnisse werden in `dist/` abgelegt, und können von einem beliebigen statischen Webserver ausgeliefert werden. Startseite ist `dist/index.html`.

Für die Entwicklung erzeugt `npm run build:dev` eine nicht-minifizierte Entwicklungsversion.
