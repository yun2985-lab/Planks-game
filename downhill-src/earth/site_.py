# where the game's mountain stands on the real Earth
import numpy as np
SITE=(46.000,10.290,150.); RE=6371000.
def back(x,z,site=SITE):
    """metres right / ahead of the summit, along the ground -> degrees north, east"""
    lat,lon,head=site; r=np.hypot(x,z); az=np.radians(head)+np.arctan2(x,z); d=r/RE; p=np.radians(lat); s=np.sin(p)*np.cos(d)+np.cos(p)*np.sin(d)*np.cos(az); la=np.arcsin(np.clip(s,-1,1)); lo=np.radians(lon)+np.arctan2(np.sin(az)*np.sin(d)*np.cos(p),np.cos(d)-np.sin(p)*s); return np.degrees(la),np.degrees(lo)
