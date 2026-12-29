# Bild-Slots: ablegen, austauschen und verlinken

Lege eigene Fotos in den passenden Ordner und passe den `src`-Pfad am jeweiligen `<img class="image-slot">` in `index.html` an:

| Bereich | Ordner | aktuell verwendeter Dateiname |
| --- | --- | --- |
| Hero / Werkstatt | `hero/` | `werkstatt.jpg` |
| Über uns / Team | `ueber-uns/` | `team.jpg` |
| Kontakt / Anfahrt | `galerie/` | `anfahrt.jpg` |
| Leistungen (optional) | `leistungen/` | Karten können bei Bedarf um einen Bild-Slot ergänzt werden |

Fotos sollten möglichst als optimiertes WebP oder JPG exportiert werden. Halte die Dateigröße niedrig (Richtwert: unter 500 KB pro Bild) und verwende für den Hero ein breites Querformat; Team- und Werkstattfotos funktionieren gut im Quer- oder quadratischen Format. Die Slots beschneiden Bilder passend mit `object-fit: cover`; ein Fallback erscheint, wenn eine Datei fehlt. Für den Hero ist die lokale Illustration `hero/werkstatt-fallback.svg` der Fallback, bei den übrigen Fotos ein eingebauter SVG-Farbverlauf.

Beim Austausch unter demselben Dateinamen kann der Browser noch die alte Version aus dem Cache anzeigen. Dann den Browser-Cache leeren oder den Dateinamen ändern und den Pfad im HTML aktualisieren.

## Neue Fotos hinzufügen

1. Datei im passenden Unterordner ablegen.
2. Im HTML an der gewünschten Stelle einen Slot ergänzen, zum Beispiel:

   ```html
   <!-- TODO: Foto in assets/bilder/leistungen/ ablegen und Pfad aktualisieren. -->
   <img class="image-slot" src="assets/bilder/leistungen/beispiel.webp" alt="Kurze, aussagekräftige Bildbeschreibung" loading="lazy">
   ```

3. Für dekorative Bilder `alt=""` verwenden; bei inhaltlichen Fotos einen passenden Alternativtext ergänzen.
4. Bei Bedarf für CSS-Hintergründe einen zentralen Pfad in `css/style.css` als Variable definieren. Für die automatischen Bild-Fallbacks muss das Element die Klasse `image-slot` behalten.
