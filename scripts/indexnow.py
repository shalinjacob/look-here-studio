#!/usr/bin/env python3
"""Tell Bing (and other IndexNow engines) that pages are new or changed. Google does not take part:
use Search Console for it. Run after publishing: python3 scripts/indexnow.py /path /path2"""
import json, sys, urllib.request

HOST = "www.lookherestudio.in"
KEY = "a18782bdb05ebb722081e938ea2bc5fc"  # public on purpose: public/<key>.txt proves we own the site

urls = [f"https://{HOST}{p}" for p in sys.argv[1:]]
if not urls:
    sys.exit("give at least one path, e.g. /christmas-gifts")
body = json.dumps({"host": HOST, "key": KEY, "keyLocation": f"https://{HOST}/{KEY}.txt", "urlList": urls}).encode()
req = urllib.request.Request("https://api.indexnow.org/indexnow", data=body, headers={"Content-Type": "application/json; charset=utf-8"})
with urllib.request.urlopen(req, timeout=30) as r:
    print(r.status, len(urls), "URLs sent")
