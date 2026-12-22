# Film Kerivoal : reprise

But : film promo stylé (80 s, de l'aube à la nuit) pour louer le château, plus trois formats verticaux.
Peu de texte, le nom du château à la fin. Plan de tournage : `plan.html`.

## Matériel
Sony A7 IV en S-Log3 / S-Gamut3.Cine (PP8), exposé à +1 diaph. DJI RS4. DJI FPV en D-Cinelike
(vol sur place très probablement interdit : catégorie A3).

## Outils
- `derush.py <dossier>` : planche contact et tableau netteté / bougé / exposition, dans `proxys/`.
- `montage.py montage.json rendus/film.mp4 [--vertical] [--apercu]` : montage et étalonnage par ffmpeg.
- `make_luts.py` : régénère `luts/`. LUT par défaut : `slog3_kerivoal_expo+1`.
- Dépendances : ffmpeg avec vidstab ; `pip install numpy opencv-python-headless colour-science`.

Testés seulement sur des images de synthèse. À vérifier sur les premiers vrais plans :
niveaux vidéo/full des fichiers Sony (les LUT attendent du full), et la courbe du drone.

## DaVinci Resolve (Mac, version 20 gratuite)
Ne pas mettre à jour vers 21.1 ou plus : le script Python y est réservé à Studio.
Pont pour la version gratuite : https://github.com/samuelgursky/davinci-resolve-mcp, section « Free edition ».
Validé par ses auteurs sur Mac en 21.0.3 gratuite, pas en 20 gratuite : à tester.
1. Cloner le dépôt, lancer `python install.py`, puis `python scripts/install_resolve_bridge.py`.
2. Redémarrer Resolve, ouvrir un projet, puis Workspace > Scripts > resolve_bridge.
3. Si le script n'apparaît pas : Resolve cherche Python dans `PYTHON3HOME` puis `/usr/local/bin/python3`.

## Étape en cours
Test de 4 plans de 10 s (fenêtre, visage, extérieur, avancée au RS4) avant le tournage.
