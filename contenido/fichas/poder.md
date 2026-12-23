---
en: statistical power, type I and type II errors
simbolos: ["1 − β", "α", "β"]
alias: [potencia, poder estadístico, error tipo 1, error tipo I, error tipo 2, error tipo II, falso positivo, falso negativo, falsa alarma, exageración, error tipo M, power, winner's curse, crisis de replicación]
preguntas: ["¿Mi estudio podía detectar algo?", "¿Qué probabilidad tengo de encontrar el efecto?", "¿Por qué los estudios chicos encuentran efectos enormes?"]
respuesta: "Es la probabilidad de detectar un efecto que sí existe. Con poco poder se te escapa, y si lo encuentras, sale exagerado."
formula: '1-\beta\approx\Phi\!\left(\frac{\delta}{\operatorname{SE}}-1.96\right)'
figura: poder
calculadora: poder
apuesta:
  p: "Un estudio chico encuentra un efecto significativo y otro grande también. ¿En cuál es más probable que el tamaño del efecto esté inflado?"
  o: [En el chico, En el grande, En los dos igual]
  x: "En el estudio chico el corte queda lejos. Solo pasan los resultados grandes, y muchos son grandes por casualidad."
confunde:
  - [valor-p, "El valor p se calcula con tus datos. El poder se calcula antes, con el efecto que quieres poder ver."]
  - [emd, "Es la misma cuenta despejando otra cosa: allí fijas el poder y buscas el efecto."]
---
## Notación
Comparas dos grupos iguales, con y sin programa. La última columna usa la Ciudad con 40 hogares por grupo y un programa que da 3 soles.
- $\delta$ | **El efecto real.** Se lee "delta". | $3$ soles
- $\hat\delta$ | **El efecto que estimas:** la diferencia de promedios. | cambia en cada estudio
- $\operatorname{SE}$ | **El error estándar de la diferencia.** | $9\sqrt{2/40}=2.01$
- $\alpha$ | **Falsas alarmas:** anunciar un efecto cuando no hay. | $0.05$
- $\beta$ | **Efectos perdidos:** no anunciar uno que sí existe. | $0.68$
- $1-\beta$ | **El poder.** | $0.32$
- $z_\beta$ | **El valor de la campana** que deja $\beta$ a la derecha. Es 0.84 para un poder de 80 %. |

## Definición y supuestos
Anuncias un efecto si $|\hat\delta|>1.96\operatorname{SE}$. El **poder** es la probabilidad de anunciarlo cuando el efecto real es $\delta$. Hay dos maneras de equivocarse:
- **Tipo I:** anunciar algo que no existe. Su probabilidad es $\alpha$ y la eliges tú.
- **Tipo II:** no anunciar algo que existe. Su probabilidad es $\beta$ y depende del efecto, de cuánta gente tienes y de cuánto varían.

Se supone que:
1. $\hat\delta$ es insesgado y sigue una campana con centro en $\delta$.
1. $\operatorname{SE}$ se conoce y es el mismo con programa y sin él.

## Teorema
### a. El poder
Con $k=\delta/\operatorname{SE}$,
$$1-\beta=\Phi(k-z_{\alpha/2})+\Phi(-k-z_{\alpha/2})$$
Si $\delta$ es positivo, el segundo sumando casi siempre es despreciable.
### b. Lo que hace falta
Para tener poder $1-\beta$, sin contar ese segundo sumando,
$$\delta=(z_{\alpha/2}+z_\beta)\operatorname{SE}$$
Con 5 % y 80 %, $\delta=2.8\operatorname{SE}$.
### c. Cuánta gente
Con $n$ por grupo y desviación $S$ en los dos,
$$n=\frac{2(z_{\alpha/2}+z_\beta)^2S^2}{\delta^2}$$
### d. La exageración
Todo efecto que pasa el corte mide más de $1.96\operatorname{SE}$. Si $\delta$ es menor que eso, todos los que se anuncian están exagerados o tienen el signo al revés.

## Demostración
### 1. Medir en errores estándar
$\hat\delta$ sigue una campana con centro en $\delta$ y ancho $\operatorname{SE}$. Entonces $\hat\delta/\operatorname{SE}$ sigue una de ancho 1, con centro en $k=\delta/\operatorname{SE}$. Anuncias si cae a la derecha de $z_{\alpha/2}$ o a la izquierda de $-z_{\alpha/2}$.
:::cuenta En la Ciudad
$k=3/2.01=1.49$.
:::
### 2. Las dos colas
El área a la derecha de $z_{\alpha/2}$ en una campana centrada en $k$ es igual, por simetría, al área a la izquierda de $k-z_{\alpha/2}$ en una centrada en cero: $\Phi(k-z_{\alpha/2})$. El área a la izquierda de $-z_{\alpha/2}$ es $\Phi(-z_{\alpha/2}-k)$. Súmalas. **Queda probado (a).**
:::cuenta En la Ciudad
$\Phi(-0.47)+\Phi(-3.45)=0.319+0.0003\approx0.32$. Dos de cada tres estudios no detectan un programa que sí funciona.
:::
### 3. Despejar el efecto
Pides $\Phi(k-z_{\alpha/2})=1-\beta$. El valor que deja $1-\beta$ a la izquierda es $z_\beta$. Entonces $k-z_{\alpha/2}=z_\beta$, y como $k=\delta/\operatorname{SE}$,
$$\delta=(z_{\alpha/2}+z_\beta)\operatorname{SE}$$
**Queda probado (b).**
:::nota El 2.8
$1.96+0.84=2.80$. El efecto tiene que medir casi tres errores estándar. Con 1.96 justos el poder es 50 %: la mitad de la campana queda de cada lado del corte.
:::
### 4. Despejar la gente
Con $n$ por grupo, las dos varianzas se suman: $\operatorname{SE}^2=S^2/n+S^2/n=2S^2/n$. Eleva (b) al cuadrado, reemplaza y despeja $n$. **Queda probado (c).**
:::usa sorteo
El error estándar de una diferencia entre dos grupos sorteados.
:::
:::cuenta En la Ciudad
$2\cdot2.8^2\cdot81/9\approx141$ hogares por grupo para ver 3 soles con poder de 80 %.
:::
### 5. Solo pasan los grandes
Anunciar exige $|\hat\delta|>1.96\operatorname{SE}$. Si $\delta<1.96\operatorname{SE}$, entonces $|\hat\delta|>\delta$ en todos los anuncios: o el efecto sale más grande que el real, o sale con el signo contrario. **Queda probado (d).**
:::cuenta En la Ciudad
El corte es $1.96\cdot2.01=3.94$ soles. El efecto real es 3. Ningún estudio de este tamaño puede anunciar un 3: en promedio anuncian 5.3.
:::

## Figura cerro | El cerro del poder
Un lado son las encuestas y el otro, el efecto. Gíralo. Lo azul es la zona donde conviene estar.

## Un ejemplo resuelto
**De cada 100 anuncios, ¿cuántos son ciertos?** Se evalúan 1000 programas y 100 sirven de verdad.

Con poder de 80 %: de los 100 que sirven se detectan 80. De los 900 que no sirven, 5 % da falsa alarma: 45. Se anuncian 125 y 45 son falsos, el 36 %.

Con poder de 20 %: se detectan 20 y las falsas alarmas siguen siendo 45. De 65 anuncios, 69 % son falsos.

El corte era 0.05 en los dos casos. Cambió el poder.
:::usa condicional
Es la condicional al revés: de los anunciados, cuántos sirven.
:::

## Problemas
### Poder de un estudio
El efecto que te importa es de 5 puntos y el error estándar de la diferencia será de 2. ¿Qué poder tienes? Responde en porcentaje.
:::respuesta 70.5 0.7
Correcto: Φ(2.5 − 1.96) = Φ(0.54).
:::
:::si 99.4
Olvidaste restar el corte: 2.5 − 1.96.
:::
:::si 29.5
Ese es β, lo que se te escapa.
:::
:::pista
¿Cuántos errores estándar mide el efecto? ¿Cuánto pasa del corte?
:::
:::solución
$k=5/2=2.5$ y $\Phi(0.54)\approx0.705$.
:::
### La mitad del efecto
Para ver un efecto de 6 soles necesitas 36 hogares por grupo. ¿Cuántos por grupo para ver uno de 3?
:::respuesta 144
Correcto: cuatro veces más.
:::
:::si 72
El efecto está al cuadrado.
:::
:::pista
En la fórmula de $n$, $\delta$ está abajo y al cuadrado.
:::
:::solución
$36\cdot2^2=144$.
:::
### Los que no se anunciaron
Un estudio con poder de 35 % no encuentra un efecto significativo. ¿Qué puedes decir?
:::opciones
- Casi nada, porque aun si el efecto existe se pierde 65 de cada 100 veces :: Correcto. La falta de anuncio era lo esperable en los dos casos.
- Que el programa no funciona :: Con ese poder, no encontrarlo es lo más común también cuando funciona.
- Que hay 35 % de probabilidad de que funcione :: El poder supone que el efecto existe. No dice qué tan probable es que exista.
:::
:::pista
Si el efecto existiera, ¿qué tan seguido saldría esto?
:::
:::solución
La primera. Lo útil es mirar el intervalo y ver qué efectos no quedan descartados.
:::
### Anuncios falsos
De 500 ideas que se prueban, 50 son ciertas. Todos los estudios tienen poder de 60 % y usan 0.05. ¿Qué porcentaje de los anuncios es falso?
:::respuesta 42.86 0.2
Correcto: 22.5 de 52.5.
:::
:::si 5
Ese es el porcentaje de las ideas falsas que se anuncian. Aquí preguntan al revés: de lo anunciado, cuánto es falso.
:::
:::si 57.14
Esos son los ciertos.
:::
:::pista
Cuenta por separado: ciertas detectadas y falsas alarmas.
:::
:::solución
Ciertas detectadas: $50\cdot0.6=30$. Falsas alarmas: $450\cdot0.05=22.5$. $22.5/52.5\approx42.9$ %.
:::
### El poder con lo que salió
Un estudio obtiene $p=0.05$ exacto. Alguien calcula después el poder con el efecto observado. Muestra que siempre da cerca de 50 % y explica por qué no agrega nada.
:::pista
Con $p=0.05$, ¿cuánto vale $\hat\delta/\operatorname{SE}$?
:::
:::solución
$p=0.05$ quiere decir $|\hat\delta|=1.96\operatorname{SE}$. Si pones ese valor como $\delta$, $k-1.96=0$ y $\Phi(0)=0.5$. Más el segundo sumando, $\Phi(-3.92)$, que es casi cero. El poder así calculado depende solo del valor p: es el mismo número escrito de otra manera.
:::

## Cuándo no vale
- **El poder no se calcula después con lo que salió.** Se calcula con el efecto más chico que te importaría.
- **Con sorteo por manzanas,** el error estándar es otro, más grande. Usarlo mal infla el poder.
- **No protege del sesgo.** Un estudio enorme y mal comparado detecta con mucho poder algo que no es el efecto.

## En R
```r
ee <- 9 * sqrt(2 / 40)
pnorm(3 / ee - 1.96)      # 0.32
power.t.test(n = 40, delta = 3, sd = 9)$power
power.t.test(delta = 3, sd = 9, power = 0.8)$n
```
`power.t.test` usa la t, así que da un poco menos de poder y pide uno o dos hogares más.

## Para el informe
"Con 40 hogares por grupo, el estudio tenía un poder de 32 % para detectar un efecto de 3 soles. La falta de una diferencia significativa no permite concluir que el programa no tuvo efecto."

## Dónde leerlo
- La evaluación de impacto en la práctica, capítulo 15, sobre muestras y poder.
- Gelman y Carlin (2014), <i lang="en">Beyond Power Calculations</i>, sobre signo y exageración.

## Explícalo sin mirar
1. Los dos errores, con un ejemplo de cada uno en un programa social.
1. De dónde sale el 2.8.
1. Por qué un estudio chico que encuentra algo suele exagerarlo.
1. Por qué el mismo corte de 0.05 puede llevar a 36 % o a 69 % de anuncios falsos.
