# Efectos: cue(sonido, tiempo musical, dB, paneo). 1 tiempo = 0,48 s.
UP.update({'portada':5,'llega la cámara':4,'escáner':9,'se levanta':10,'esfuerzo':6,'bien hecho':4,'taza':3,'vuelve el color':3,'tic grave':-5,'salto':-7,'día 30':1})
cue('mechanical-shutter-light',.12,3,start=True,why='portada')
# 0 gancho
cue('whoosh-slow-soft',1.5,6,-.2,why='recorrido');cue('foley-fabric-touch',1.0,5,why='se coloca');cue('impact-light-firm',2.6,2,why='llega la cámara');cue('pop-medium-in',1.25,1,-.4,why='marcador')
for b in(1,2,3):cue('click-latch-firm',b+.5,6,(-1)**b*.3,why='tic')
# 4 escáner
cue('digital-scan-clear',4.2,3,start=True,why='escáner');cue('digital-process-subtle',5.0,3,start=True,why='escáner')
for i,b in enumerate((5.5,5.95,6.4)):cue('pop-medium-in',b+.1,4,(-.3,0,.3)[i],why='etiqueta');cue('tone-step-%d'%(i+1),b+.12,0,why='etiqueta')
# 8 dolor
for b in(8,8.5,9,9.5):cue('impact-medium-firm',b+.02,1,why='golpe de zoom');cue('impact-deep-soft',b+.02,1,mx=.22,why='latido');cue('impact-deep-soft',b+.2,-3,mx=.22,why='latido')
for b in(8.05,9.05):cue('phone-vibrate-hand',b,7,start=True,why='temblor')
for b in(8.35,9.3,10.8):cue('props-drip',b,9,.3,why='sudor')
cue('whoosh-medium-soft',9.7,6,why='jadeo')
# 10 cronómetro
for i,b in enumerate((10.35,11.35)):cue('click-latch-firm',b,10,(-1)**i*.2,why='tic');cue('impact-light-firm',b,1,why='tic grave')
for b in(10.05,11.0):cue('phone-vibrate-hand',b,5,start=True,why='temblor')
cue('digital-power-down',10.6,1,start=True,why='se frena');cue('reverse-whoosh-short-soft',11.6,6,why='jadeo')
# tiza: (inicio, de, a) con duración
def tiza(b0,D,n):
    for k in range(n):
        v=(k+.45)/n;cue('writing-chalk-tick',b0+.1+(1-(1-v)**(1/3))*D*.75,9,-.2,mx=.16,why='tiza')
tiza(12,2,1);tiza(24,2,6);tiza(28,1,7);tiza(32,1,7);tiza(35,1,9)
cue('impact-light-firm',12.9,1,why='llega la cámara')
# 14 cama
cue('foley-fabric-slide',14.15,8,why='se levanta');cue('transform-stretch',14.3,4,mx=.36,why='esfuerzo');cue('phone-vibrate-hand',14.5,5,start=True,why='temblor')
cue('notification-failure-fall',15.0,0,start=True,mx=.5,why='falla');cue('impact-heavy-firm',15.22,3,why='cae en la cama');cue('impact-deep-soft',15.22,1,mx=.5,why='cae en la cama');cue('foley-fabric-touch',15.24,8,why='cae en la cama')
cue('pop-large-in',15.38,2,why='marcador cama')
# 16 drop
cue('impact-deep-hard',16,1,why='primer drop');cue('whoosh-slow-soft',17,7,.2,why='órbita');cue('pop-medium-in',16.1,4,-.4,why='marcador')
for b in(16.5,17,17.5):cue('click-latch-medium',b,7,-.3,why='pasa un día')
# 18-24 técnica
for b in(18,20,22):cue('pop-large-in',b+.08,1,why='paso')
cue('whoosh-medium-medium',18.9,3,why='zoom');cue('swish-medium',18.65,5,why='línea guía')
cue('transform-stretch',20.5,5,mx=.4,why='se endereza');cue('impact-light-firm',20.9,3,why='se endereza');cue('swish-medium',21.05,5,why='línea guía')
for b in(22.25,23.25):cue('transform-inflate',b,5,mx=.3,why='aprieta')
cue('digital-power-up',22.3,2,start=True,mx=.8,why='abdomen')
for b in(19.05,21.2,23.05):cue('notification-success-soft',b,2,.2,why='bien hecho')
# 24 pizarra, 26 anatomía
for b in(24.6,28.5,32.5,35.5):cue('whoosh-medium-soft',b,5,why='zoom')
for i in range(8):cue('tone-step-%d'%(min(5,1+i*5//8)),26+1.5*(i+1)/8.99,4,(-1)**i*.2,why='abdomen')
cue('digital-power-up',26.05,1,start=True,why='abdomen');cue('whoosh-slow-soft',27,6,why='órbita')
# 29 salta de la cama
cue('foley-fabric-slide',29.15,8,why='se levanta');cue('whoosh-medium-medium',29.55,5,.2,why='salto');cue('impact-heavy-firm',30.1,2,why='aterriza');cue('impact-deep-soft',30.1,0,mx=.5,why='aterriza')
cue('move-spring',30.25,3,why='brazos arriba');cue('pop-large-in',30.45,2,.3,why='marcador cama');cue('notification-success-soft',30.75,3,.2,why='bien hecho')
# 33 mesa
cue('whoosh-slow-soft',34,7,why='órbita');cue('foley-glass-touch',33.4,8,why='taza');cue('foley-glass-touch',34.4,6,why='taza');cue('shimmer-short-soft',33.1,5,why='brillo')
cue('notification-success-chime',35.35,3,why='día 30')
# 36 total
cue('mechanical-shutter-heavy',36,4,why='blanco y negro');cue('data-countup-medium',36.05,0,start=True,why='contador');cue('data-number-land',38.55,3,why='60 min');cue('shimmer-short-soft',38.7,2,why='vuelve el color')
for i in range(7):cue('click-latch-firm',36.5+i*.3,4,(-1)**i*.35,why='tic contador')
cue('riser-1s-strong',40,1,why='subida')
# 40 recompensa
cue('impact-deep-hard',40,2,why='segundo drop');cue('shimmer-medium-bright',40.05,3,why='segundo drop');cue('foley-fabric-touch',40.2,8,why='cruza brazos')
cue('whoosh-fast-medium',41.95,4,why='saca músculo');cue('move-spring',42.05,3,why='saca músculo');cue('impact-medium-firm',42.2,3,why='saca músculo');cue('celebration-popper',42.05,3,why='confeti');cue('whoosh-slow-soft',43.2,6,why='órbita')
# 44 comenta
for i in range(3):cue('pop-large-in',44.7+i*.35+.12,3,(-.4,0,.4)[i],why='tarjeta')
cue('pop-medium-in',46.1,4,why='coméntalo');cue('pop-medium-in',46.4,4,why='caja');cue('click-toggle-on-firm',46.9,5,-.4,why='elige')
n=len('NO, PERO EMPIEZO HOY')
for k in range(n):cue('keyboard-letter-firm',47.3+1.7*(k+1)/n,7+(k%3)-1,(-1)**k*.12,mx=.12,why='escribe')
cue('click-button-firm',49.3,7,.3,why='envía');cue('notification-message-out-clear',49.35,4,start=True,why='envía')
cue('pop-large-bubble',49.8,6,why='sígueme');cue('shimmer-short-soft',50,5,why='sígueme')
for b in(50,51):cue('click-latch-medium',b+.02,8,why='pulso del botón')
