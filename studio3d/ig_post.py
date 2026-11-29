#!/usr/bin/env python3
"""Publie un Reel sur Instagram (@le_capitaine_raconte) via l'API Graph de Meta.
Le jeton est injecté par le proxy de la session (hôte graph.facebook.com) : aucun secret ici.
Usage : python3 ig_post.py <id_video>   (lit studio3d/ig/<id>.json : {"caption": ..., "comment": ...})
        python3 ig_post.py --next       (publie la prochaine vidéo de studio3d/ig/BACKLOG.txt pas encore dans POSTED.txt)
Chaque publication réussie est ajoutée à studio3d/ig/POSTED.txt ; une vidéo déjà publiée est refusée (pas de doublon).
La vidéo et la couverture doivent être poussées sur GitHub (URL raw épinglée au dernier commit qui les touche)."""
import json, os, subprocess, sys, time, urllib.parse, urllib.request
IG = '17841452995485704'; API = 'https://graph.facebook.com/v21.0'
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
REPO = 'https://raw.githubusercontent.com/victormoreaudejaeck-eng/capitaine-raconte'
def call(method, path, **params):
    data = urllib.parse.urlencode(params).encode() if method == 'POST' else None
    url = f'{API}/{path}' + ('' if method == 'POST' else '?' + urllib.parse.urlencode(params))
    try:
        with urllib.request.urlopen(urllib.request.Request(url, data=data, method=method), timeout=120) as r: return json.load(r)
    except urllib.error.HTTPError as e: return json.loads(e.read() or b'{}')
def sha(path): return subprocess.run(['git', '-C', ROOT, 'log', '-1', '--format=%H', '--', path], capture_output=True, text=True).stdout.strip()
def posted():
    p = os.path.join(ROOT, 'studio3d', 'ig', 'POSTED.txt'); return set(open(p).read().split()) if os.path.exists(p) else set()
def main(vid):
    if vid in posted(): sys.exit(f'{vid} déjà publié sur Instagram (POSTED.txt)')
    meta = json.load(open(os.path.join(ROOT, 'studio3d', 'ig', f'{vid}.json')))
    v, c = f'videos/{vid}.mp4', f'videos/{vid}_cover.jpg'
    sv, sc = sha(v), sha(c)
    if not sv: sys.exit(f'{v} absent de git : pousse-le d\'abord')
    params = dict(media_type='REELS', video_url=f'{REPO}/{sv}/{v}', caption=meta['caption'], share_to_feed='true')
    if sc: params['cover_url'] = f'{REPO}/{sc}/{c}'
    cont = call('POST', f'{IG}/media', **params); print('conteneur', cont)
    if 'id' not in cont: sys.exit(1)
    for _ in range(60):
        st = call('GET', cont['id'], fields='status_code,status').get('status_code'); print('statut', st)
        if st == 'FINISHED': break
        if st == 'ERROR': sys.exit('erreur de traitement Instagram')
        time.sleep(10)
    pub = call('POST', f'{IG}/media_publish', creation_id=cont['id']); print('publié', pub)
    if 'id' not in pub: sys.exit(1)
    if meta.get('comment'): print('commentaire', call('POST', f"{pub['id']}/comments", message=meta['comment']))
    print('lien', call('GET', pub['id'], fields='permalink').get('permalink'))
    open(os.path.join(ROOT, 'studio3d', 'ig', 'POSTED.txt'), 'a').write(vid + '\n')
if __name__ == '__main__':
    a = sys.argv[1]
    if a == '--next':
        todo = [l.strip() for l in open(os.path.join(ROOT, 'studio3d', 'ig', 'BACKLOG.txt')) if l.strip() and l.strip() not in posted()]
        if not todo: sys.exit('rattrapage terminé : rien à publier')
        a = todo[0]; print('rattrapage :', a, f'({len(todo) - 1} restantes ensuite)')
    main(a)
