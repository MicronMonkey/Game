import numpy as np,pyworld as pw,soundfile as sf,subprocess,glob,os
from conv import load,f0med
from scipy.interpolate import interp1d
os.makedirs('an2',exist_ok=True)
def conv(p,out,target,fr):
    x,sr=load(p); f,t=pw.harvest(x,sr,f0_floor=60,f0_ceil=420); f=pw.stonemask(x,f,t,sr); sp=pw.cheaptrick(x,f,t,sr); ap=pw.d4c(x,f,t,sr); med=np.median(f[f>0]); k=target/med
    n=sp.shape[1]; ix=np.arange(n)/fr; sp2=np.exp(np.apply_along_axis(lambda r:np.interp(ix,np.arange(n),r),1,np.log(sp+1e-16))); ap2=np.apply_along_axis(lambda r:np.interp(ix,np.arange(n),r),1,ap)
    lf=np.where(f>0,np.exp(np.log(np.maximum(f,1)/med)*1.12)*med*k,0); y=pw.synthesize(lf,sp2.copy(order='C'),ap2.copy(order='C'),sr); y*=.97*min(1/np.abs(y).max(),np.sqrt((x**2).mean())/np.sqrt((y**2).mean()) if 1 else 1)
    sf.write('t.wav',y,sr); subprocess.run(['ffmpeg','-v','error','-y','-i','t.wav','-af','treble=g=2:f=5000,loudnorm=I=-17:TP=-1.5','-ar','24000','-b:a','48k',out]); return med
if __name__=="__main__":
  for p in sorted(glob.glob('vo/*-an*.mp3')): o='an2/'+os.path.basename(p); m=conv(p,o,212,1.17); print(os.path.basename(p),round(m),'->',round(f0med(o)))
