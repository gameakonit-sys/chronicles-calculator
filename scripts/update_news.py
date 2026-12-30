#!/usr/bin/env python3
"""Refresh only news metadata; never store the full articles or artwork."""
import datetime as dt, json, pathlib, urllib.request, urllib.parse
ROOT=pathlib.Path(__file__).resolve().parents[1]
path=ROOT/'web/news.json'
old=json.loads(path.read_text(encoding='utf-8'))
query=urllib.parse.urlencode({'appid':3218230,'count':100,'maxlength':1,'format':'json'})
request=urllib.request.Request('https://api.steampowered.com/ISteamNews/GetNewsForApp/v0002/?'+query,headers={'User-Agent':'AAC-Calculator news metadata'})
with urllib.request.urlopen(request,timeout=30) as response:
    raw=json.load(response)
items={str(x['id']):x for x in old['items']}
for x in raw['appnews']['newsitems']:
    title=str(x.get('title','')).strip()
    u=urllib.parse.urlparse(x.get('url',''))
    if u.scheme!='https' or u.hostname not in ('steamcommunity.com','store.steampowered.com','steamstore-a.akamaihd.net'): continue
    if not title or x.get('feedname')!='steam_community_announcements':continue
    stamp=dt.datetime.fromtimestamp(x['date'],dt.timezone.utc).isoformat().replace('+00:00','Z')
    gid=str(x['gid']);low=title.lower()
    category='Объявления'
    if 'patch' in low or 'maintenance completed' in low:category='Обновления и патчи'
    elif 'maintenance' in low:category='Технические работы'
    elif 'event' in low:category='События'
    items[gid]={'id':gid,'title':title,'url':x['url'],'publishedAt':stamp,'category':category,'source':'Steam · XLGAMES','feed':'Community Announcements'}
updated=sorted(items.values(),key=lambda x:x['publishedAt'],reverse=True)[:int(old.get('archiveLimit',2000))]
if updated!=old['items']:
    old.update(items=updated,total=len(updated),fetchedAt=dt.datetime.now(dt.timezone.utc).isoformat().replace('+00:00','Z'))
    path.write_text(json.dumps(old,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
