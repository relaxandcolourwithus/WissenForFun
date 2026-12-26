# python3 render.py <folge> stills 1 5 9 ... | python3 render.py <folge> video
import sys,json,base64,subprocess,os,threading,http.server,functools
from concurrent.futures import ProcessPoolExecutor
from playwright.sync_api import sync_playwright
R=os.path.dirname(os.path.abspath(__file__)); F=sys.argv[1]; D=f'{R}/folgen/{F}'; FPS=30
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def serve():
    s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=R)); threading.Thread(target=s.serve_forever,daemon=True).start(); return s.server_port
def opened(p,port):
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']); g=b.new_page(); g.on('pageerror',lambda e:print('JS',e)); g.goto(f'http://127.0.0.1:{port}/index.html?f={F}'); g.wait_for_function('window.ready',timeout=15000); return g
def shot(g,t): return base64.b64decode(g.evaluate("t=>{frame(t);return cv.toDataURL('image/jpeg',.93)}",t).split(',')[1])
def part(a):
    k,i0,i1=a; o=f'{D}/part{k}.mp4'
    ff=subprocess.Popen(['ffmpeg','-y','-loglevel','error','-f','image2pipe','-c:v','mjpeg','-r',str(FPS),'-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv,format=yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709','-color_range','tv','-c:v','libx264','-threads','1','-crf','18','-preset','veryfast',o],stdin=subprocess.PIPE)
    with sync_playwright() as p:
        g=opened(p,serve())
        for i in range(i0,i1): ff.stdin.write(shot(g,i/FPS))
    ff.stdin.close(); assert ff.wait()==0; return o
if __name__=='__main__':
    if sys.argv[2]=='stills':
        os.makedirs(f'{D}/stills',exist_ok=True)
        with sync_playwright() as p:
            g=opened(p,serve())
            for t in sys.argv[3:]: open(f'{D}/stills/{float(t):06.2f}.jpg','wb').write(shot(g,float(t)))
    else:
        n=int((json.load(open(f'{D}/timing.json'))[-1]['end']+1.2)*FPS); h=n//2
        with ProcessPoolExecutor(2) as e: ps=list(e.map(part,[(0,0,h),(1,h,n)]))
        open(f'{D}/l.txt','w').write(''.join(f"file '{x}'\n" for x in ps))
        subprocess.check_call(['ffmpeg','-y','-loglevel','error','-f','concat','-safe','0','-i',f'{D}/l.txt','-c','copy',f'{D}/stumm.mp4']); print('ok',n)
