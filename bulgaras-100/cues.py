# Efectos: cue(sonido, tiempo musical, dB, paneo). 1 tiempo = 0,48 s.
UP.update({'escáner':8,'se agacha':6,'bien hecho':4,'vuelve el color':3})
cue('mechanical-shutter-light',.12,8,start=True,why='portada')
def baja(b,g=0):cue('foley-fabric-slide',b,g+6,why='baja');cue('whoosh-medium-soft',b,g+4,why='jadeo')
def sube(b,g=0):cue('swish-medium',b,g+3,why='sube')
def latir(b,g=0):cue('impact-deep-soft',b+.02,g+1,mx=.22,why='latido');cue('impact-deep-soft',b+.2,g-3,mx=.22,why='latido')
# 0 gancho y 4 escáner
cue('whoosh-slow-soft',1.8,6,-.2,why='recorrido');baja(.55);sube(1.5);baja(2.5);sube(3.5);cue('pop-medium-in',1.25,1,-.4,why='marcador')
cue('digital-scan-clear',4.2,3,start=True,why='escáner');cue('digital-process-subtle',5.0,3,start=True,why='escáner')
for i,b in enumerate((1.6,2.05,2.5)):cue('pop-medium-in',4+b+.1,4,(-.3,.2,.2)[i],why='etiqueta');cue('tone-step-%d'%(i+1),4+b+.12,2,why='etiqueta')
# 8 arde, 10 otra pierna
for b in(8,8.5,9,9.5):cue('impact-medium-firm',b+.02,1,why='golpe de zoom');latir(b)
for b in(8.05,9.05):cue('phone-vibrate-hand',b,7,start=True,why='temblor')
for b in(8.35,9.3,11.3):cue('props-drip',b,9,.3,why='sudor')
cue('whoosh-medium-medium',10.35,3,why='cambia de pierna');cue('impact-medium-firm',10.75,3,.2,why='pie al banco');cue('impact-light-firm',10.8,2,-.1,why='pie al suelo')
cue('whoosh-medium-medium',11.4,2,why='zoom');cue('reverse-whoosh-short-soft',11.3,6,why='jadeo');cue('foley-fabric-slide',11.4,6,why='baja')
def tiza(b0,D,n):
    for k in range(n):
        v=(k+.45)/n;cue('writing-chalk-tick',b0+.1+(1-(1-v)**(1/3))*D*.75,9,-.2,mx=.16,why='tiza')
tiza(12,2,1);tiza(23,1,9);tiza(27,1,10);cue('impact-light-firm',12.9,4,why='llega la cámara')
# 14 se cae el control
cue('swish-soft',14.45,6,.2,why='cae el control');cue('foley-plastic-slide',14.6,7,.2,why='cae el control');cue('impact-light-hard',14.6,5,.2,why='cae el control');cue('click-latch-medium',14.75,7,.2,why='rebota')
cue('foley-fabric-slide',14.75,6,why='se agacha');cue('phone-vibrate-hand',14.75,6,start=True,mx=.4,why='temblor')
cue('impact-heavy-firm',15.15,2,why='¡ay!');cue('notification-failure-fall',15.15,0,start=True,mx=.42,why='¡ay!');cue('pop-large-in',15.42,2,why='marcador control')
# 16 drop
cue('impact-deep-hard',16,1,why='primer drop');cue('pop-medium-in',16.1,4,-.4,why='marcador')
for b in(16.25,16.5,16.75):cue('click-latch-medium',b,7,-.3,why='pasa un día')
# técnica
for b in(17,19,21):cue('pop-large-in',b+.08,1,why='paso')
cue('whoosh-medium-medium',17.4,3,-.2,why='pie atrás');cue('impact-medium-firm',17.75,3,-.3,why='pie al banco')
for b in(17.8,18.3):cue('click-latch-medium',b,6,-.3,why='flecha')
baja(19.6,1);cue('transform-stretch',19.6,3,mx=.4,why='baja');cue('impact-light-firm',21.45,4,why='talón');cue('digital-power-up',21.45,3,start=True,mx=.5,why='empuja');sube(21.8,2)
for b in(18.05,20.1,22.1):cue('notification-success-soft',b,2,.2,why='bien hecho')
cue('whoosh-medium-soft',23.5,5,why='zoom')
# 24 lo recoge
cue('foley-fabric-slide',24.25,8,why='se agacha');cue('foley-plastic-slide',24.55,9,.1,why='agarra el control');cue('click-clap-soft',24.55,4,.1,why='agarra el control')
cue('whoosh-medium-medium',24.9,3,why='se levanta');cue('move-spring',25.1,3,why='brazos arriba');cue('shimmer-short-soft',25.1,4,why='brillo');cue('pop-large-in',25.42,2,.3,why='marcador control');cue('notification-success-soft',25.7,3,.2,why='bien hecho')
cue('notification-success-chime',27.35,3,why='día 30')
# 28 total
cue('mechanical-shutter-heavy',28,4,why='blanco y negro');cue('data-countup-medium',28.05,0,start=True,why='contador');cue('data-number-land',30.55,3,why='3.000');cue('shimmer-short-soft',30.7,2,why='vuelve el color')
for b in(28.5,30.5):cue('foley-fabric-slide',b,1,why='baja en silencio')
for b in(29.5,31.3):cue('swish-soft',b,1,why='sube en silencio')
cue('riser-1s-strong',32,1,why='subida')
# 32 recompensa
cue('impact-deep-hard',32,2,why='segundo drop');cue('shimmer-medium-bright',32.05,3,why='segundo drop');cue('foley-fabric-touch',32.2,8,why='cruza brazos')
cue('whoosh-fast-medium',33.95,4,why='saca músculo');cue('move-spring',34.05,3,why='saca músculo');cue('celebration-popper',34.05,3,why='confeti')
# 35 comenta
for i in range(3):cue('pop-large-in',35.25+i*.25+.1,3,(-.4,0,.4)[i],why='tarjeta')
cue('pop-large-bubble',36.15,5,why='coméntalo');cue('click-toggle-on-firm',36.58,6,-.4,why='elige')
# 38 sígueme: aparece el logo, sale el +, lo toca, pétalos
cue('whoosh-medium-medium',38.1,4,.2,why='gira el logo');cue('impact-deep-soft',38.3,3,mx=.5,why='llega el logo');cue('pop-medium-in',38.5,5,.2,why='sale el +')
cue('foley-fabric-slide',38.9,6,why='estira el brazo');cue('swish-medium',39.1,4,why='estira el brazo')
cue('click-button-firm',39.35,9,.2,why='toca el +');cue('impact-light-firm',39.35,3,.2,why='toca el +');cue('notification-success-chime',39.42,3,start=True,why='seguido');cue('celebration-popper',39.37,0,.1,why='pétalos')
cue('shimmer-short-soft',39.8,5,why='pétalos');cue('move-spring',39.9,3,-.2,why='celebra')
