"""Check the production static site using only the Python standard library."""
from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urlsplit, unquote, urljoin
from xml.etree import ElementTree as ET
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from urllib.request import urlopen
from threading import Thread
from functools import partial
import collections, json, re, sys
ROOT=Path(__file__).resolve().parent.parent
BASE='https://kukucosmetics.com/'
class Page(HTMLParser):
    def __init__(self):
        super().__init__(); self.canon=[];self.h1=0;self.title=[];self.in_title=False;self.desc=[];self.urls=[];self.ids=[];self.schema=[];self.schema_parts=None;self.forms=0;self.imgs=0;self.lazy=0;self.dim=0
    def handle_starttag(self,tag,attrs):
        a=dict(attrs)
        if tag=='h1':self.h1+=1
        if tag=='title':self.in_title=True
        if tag=='meta' and a.get('name')=='description':self.desc.append(a.get('content',''))
        if tag=='link' and a.get('rel')=='canonical':self.canon.append(a.get('href'))
        if tag=='script' and a.get('type')=='application/ld+json':self.schema_parts=[]
        if a.get('id'):self.ids.append(a['id'])
        if tag=='form':self.forms+=1
        if tag=='img':
            self.imgs+=1;self.lazy+=a.get('loading')=='lazy';self.dim+=bool(a.get('width') and a.get('height'))
        for key in ('href','src'):
            if a.get(key) and not(tag=='link' and a.get('rel')=='canonical'):self.urls.append((tag,a[key]))
    def handle_data(self,data):
        if self.in_title:self.title.append(data)
        if self.schema_parts is not None:self.schema_parts.append(data)
    def handle_endtag(self,tag):
        if tag=='title':self.in_title=False
        if tag=='script' and self.schema_parts is not None:self.schema.append(json.loads(''.join(self.schema_parts)));self.schema_parts=None
def local_path(url):
    p=urlsplit(url)
    return ROOT/(unquote(p.path).lstrip('/') or 'index.html')
sitemap=ET.parse(ROOT/'sitemap.xml')
urls=[node.text for node in sitemap.iter() if node.tag.endswith('}loc')]
assert len(urls)==64, len(urls)
titles=set();descs=set();assets=set();stats=collections.Counter();pages={};ref_links={}
for url in urls:
    path=local_path(url);page=Page();page.feed(path.read_text());pages[url]=page
    assert page.h1==1 and page.canon==[url] and len(page.desc)==1 and page.desc[0] and page.schema, (url,page.h1,page.canon)
    title=''.join(page.title).strip();assert title and title not in titles,(url,title);titles.add(title)
    assert page.desc[0] not in descs,(url,page.desc);descs.add(page.desc[0])
    assert len(page.ids)==len(set(page.ids)),(url,'duplicate IDs',[k for k,v in collections.Counter(page.ids).items() if v>1])
    assert 'kukucosmetics.netlify.app' not in path.read_text(),url
    stats.update(pages=1,images=page.imgs,lazy_images=page.lazy,images_with_dimensions=page.dim)
    for tag,link in page.urls:
        result=urljoin(url,link);o=urlsplit(result)
        if o.netloc!='kukucosmetics.com':continue
        f=local_path(result)
        assert f.is_file(),(url,link,'broken internal path')
        if tag in ('img','script','link'):assets.add(f)
        if tag=='a' and o.fragment:ref_links.setdefault(url,[]).append((result,o.fragment))
for src,links in ref_links.items():
    for target,fragment in links:
        target=target.split('#')[0]
        if target in pages:assert fragment in pages[target].ids, (src,target,fragment)
assert sum(p.forms for p in pages.values())==2
# Test real HTTP delivery from a temporary local static server.
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(ROOT)));thread=Thread(target=server.serve_forever,daemon=True);thread.start()
try:
    origin=f'http://127.0.0.1:{server.server_port}'
    for url in urls:
        with urlopen(origin+urlsplit(url).path) as response:
            assert response.status==200 and b'data-kuku-design' in response.read(),url
finally:
    server.shutdown();server.server_close()
print(f"PASS: {len(urls)} HTTP 200 pages; {len(titles)} unique titles; {len(descs)} unique descriptions; 64 canonicals, H1s, and JSON-LD; {len(assets)} local assets; {stats['images_with_dimensions']}/{stats['images']} image dimensions; {stats['lazy_images']} lazy images; 2 enquiry forms.")
