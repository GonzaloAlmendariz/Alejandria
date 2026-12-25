---
en: statistical power, type I and type II errors
simbolos: ["1 − β", "α", "β"]
alias: [potencia, poder estadístico, error tipo 1, error tipo I, error tipo 2, error tipo II, falso positivo, falso negativo, falsa alarma, exageración, error tipo M, power, winner's curse, crisis de replicación]
preguntas: ["¿Mi estudio podía detectar algo?", "¿Qué probabilidad tengo de encontrar el efecto?", "¿Por qué los estudios chicos encuentran efectos enormes?"]
respuesta: "Es la probabilidad de detectar un efecto que sí existe. Con poco poder casi nunca lo detectas, y si lo detectas, suele salir exagerado."
formula: |
  $$\n{1}{1-\beta}\approx\n{2}{\Phi}\!\left(\n{3}{\frac{\delta}{\operatorname{SE}}}-\n{4}{1.96}\right)$$
  1 arriba | el poder: qué tan seguido lo detectas
  2 abajo | qué parte de la campana queda a la izquierda
  3 arriba | el efecto, en errores estándar
  4 abajo | el corte que hay que pasar
  lee | resta 1.96 al efecto contado en errores estándar: el poder es la parte de la campana a la izquierda de ese punto.
figura: poder
calculadora: poder
apuesta:
  p: "Un estudio chico encuentra un efecto significativo y otro grande también. ¿En cuál es más probable que el tamaño del efecto esté exagerado?"
  o: [En el chico, En el grande, En los dos igual]
  x: "En el estudio chico el corte queda lejos. Solo pasan los resultados grandes, y muchos son grandes por casualidad."
confunde:
  - [valor-p, "**\"Si un estudio chico da un resultado estadísticamente significativo, el efecto debe ser grande.\"** Es falso. Con poco poder solo pasan el corte los resultados más grandes, y muchos lo son por azar. El valor p se calcula con tus datos. El poder, antes, con el efecto que quieres detectar."]
  - [emd, "Es la misma cuenta despejando otra cosa: allí fijas el poder y buscas el efecto."]
---
## Notación
Comparas dos grupos iguales, con y sin programa. La última columna usa la Ciudad con 40 hogares por grupo y un programa que da 3 soles. El error estándar sale así:
:::anota
$$\n{1}{9}\,\sqrt{\frac{\n{2}{2}}{\n{3}{40}}}=2.01$$
1 abajo | cuánto varía el gasto
2 arriba | dos grupos: uno con programa y otro sin él
3 abajo | hogares en cada grupo
:::
- $\delta$ | **El efecto real.** Se lee "delta". | $3$ soles
- $\hat\delta$ | **El efecto que estimas:** la diferencia de promedios. | cambia en cada estudio
- $\operatorname{SE}$ | **El error estándar de la diferencia.** | $9\sqrt{2/40}=2.01$
- $\alpha$ | **Falsas alarmas:** anunciar un efecto cuando no hay. | $0.05$
- $\beta$ | **Efectos perdidos:** no anunciar uno que sí existe. | $0.68$
- $1-\beta$ | **El poder.** | $0.32$
- $z_\beta$ | **El valor de la campana** que deja $\beta$ a la derecha. Es 0.84 para un poder de 80 %. |
- $k=\delta/\operatorname{SE}$ | **El efecto real, medido en errores estándar.** | $1.49$

### Símbolos de fichas anteriores
- $z_{\alpha/2}$ | **El corte.** | $1.96$
- $\Phi$ | **El área de la campana a la izquierda de un número.** | $\Phi(-0.47)=0.32$
- $n,\;S$ | **Personas en cada grupo y desviación estándar.** | $40$ y $9$

## Definición y supuestos
Anuncias un efecto si $|\hat\delta|>1.96\operatorname{SE}$. El **poder** es la probabilidad de anunciarlo cuando el efecto real es $\delta$. Hay dos maneras de equivocarse:
- **Tipo I:** anunciar algo que no existe. Su probabilidad es $\alpha$ y la eliges tú.
- **Tipo II:** no anunciar algo que existe. Su probabilidad es $\beta$ y depende del efecto, de cuánta gente tienes y de cuánto varían.

Se supone que:
1. $\hat\delta$ es insesgado y sigue una campana con centro en $\delta$.
1. $\operatorname{SE}$ se conoce y es el mismo con programa y sin él.

## Teorema
### a. Fórmula del poder
Con $k=\delta/\operatorname{SE}$,
:::anota
$$\begin{aligned}1-\beta=\,&\n{1}{\Phi(k-z_{\alpha/2})}\\[4pt]&+\n{2}{\Phi(-k-z_{\alpha/2})}\end{aligned}$$
1 arriba | los que pasan el corte por el lado correcto
2 abajo | los que lo pasan por el lado contrario
:::
Si $\delta$ es positivo, el segundo sumando casi siempre es despreciable.
### b. Efecto necesario
Para tener poder $1-\beta$, sin contar ese segundo sumando,
:::anota
$$\delta=(\n{1}{z_{\alpha/2}}+\n{2}{z_\beta})\operatorname{SE}$$
1 arriba | 1.96: para llegar al corte
2 abajo | 0.84: para pasarlo 80 de cada 100 veces
:::
Con 5 % y 80 %, $\delta=2.8\operatorname{SE}$.
### c. Tamaño de muestra
Con $n$ por grupo y desviación $S$ en los dos,
:::anota
$$n=\frac{2(z_{\alpha/2}+z_\beta)^2\n{1}{S^2}}{\n{2}{\delta^2}}$$
1 arriba | si la gente varía más, hacen falta más hogares
2 abajo | con la mitad de efecto, cuatro veces más hogares
:::
### d. Exageración del efecto
Todo efecto que pasa el corte mide más de $1.96\operatorname{SE}$. Si $\delta$ es menor que eso, todos los que se anuncian están exagerados o tienen el signo al revés.

## Demostración
**El plan.** El efecto estimado cambia de un estudio a otro y sigue una campana centrada en el efecto real. El poder es la parte de esa campana que pasa el corte, así que se calcula como un área. (b) y (c) despejan de ahí el efecto y la muestra. (d) mira cómo son los resultados que pasan.

### 1. Efecto en errores estándar
$\hat\delta$ sigue una campana con centro en $\delta$ y ancho $\operatorname{SE}$. Entonces $\hat\delta/\operatorname{SE}$ sigue una de ancho 1, con centro en $k=\delta/\operatorname{SE}$. Anuncias si cae a la derecha de $z_{\alpha/2}$ o a la izquierda de $-z_{\alpha/2}$.
:::cuenta En la Ciudad
$k=3/2.01=1.49$.
:::
### 2. Área de las dos colas
El área a la derecha de $z_{\alpha/2}$ en una campana centrada en $k$ es igual, por simetría, al área a la izquierda de $k-z_{\alpha/2}$ en una centrada en cero: $\Phi(k-z_{\alpha/2})$. El área a la izquierda de $-z_{\alpha/2}$ es $\Phi(-z_{\alpha/2}-k)$. Súmalas. **Queda probado (a).**
:::cuenta En la Ciudad
$\Phi(-0.47)+\Phi(-3.45)=0.319+0.0003\approx0.32$. Dos de cada tres estudios no detectan un programa que funciona.
:::
### 3. Despeje del efecto
Pides $\Phi(k-z_{\alpha/2})=1-\beta$. El valor que deja $1-\beta$ a la izquierda es $z_\beta$. Entonces $k-z_{\alpha/2}=z_\beta$, y como $k=\delta/\operatorname{SE}$,
:::anota
$$\n{1}{\frac{\delta}{\operatorname{SE}}}=\n{2}{z_{\alpha/2}+z_\beta}\;\Rightarrow\;\delta=(z_{\alpha/2}+z_\beta)\operatorname{SE}$$
1 arriba | cuántos errores mide el efecto
2 abajo | cuántos tiene que medir: 1.96 + 0.84 = 2.8
:::
**Queda probado (b).**
:::cuenta En la Ciudad
$(1.96+0.84)\cdot2.01=5.6$ soles. Es el efecto que 40 hogares por grupo detectan con poder de 80 %.
:::
:::nota Origen del 2.8
$1.96+0.84=2.80$. El efecto tiene que medir casi tres errores estándar. Con 1.96 justos el poder es 50 %: la mitad de la campana queda de cada lado del corte.
:::
### 4. Despeje del tamaño de muestra
Con $n$ por grupo, las dos varianzas se suman:
:::anota
$$\operatorname{SE}^2=\n{1}{\frac{S^2}n}+\n{2}{\frac{S^2}n}=\frac{2S^2}n$$
1 arriba | el grupo con programa
2 abajo | el grupo sin él
:::
Eleva (b) al cuadrado, reemplaza y despeja $n$. **Queda probado (c).**
:::usa sorteo b
El error estándar de una diferencia entre dos grupos sorteados.
:::
:::cuenta En la Ciudad
$2\cdot2.8^2\cdot81/9\approx141$ hogares por grupo para ver 3 soles con poder de 80 %.
:::
### 5. Efectos que pasan el corte
Anunciar exige $|\hat\delta|>1.96\operatorname{SE}$. Si $\delta<1.96\operatorname{SE}$, entonces $|\hat\delta|>\delta$ en todos los anuncios: o el efecto sale más grande que el real, o sale con el signo contrario. **Queda probado (d).**
:::cuenta En la Ciudad
El corte es $1.96\cdot2.01=3.94$ soles. El efecto real es 3. Ningún estudio de este tamaño puede anunciar un 3: en promedio anuncian 5.3.
:::

## Figura cerro | Poder según entrevistas y efecto
Un lado son las entrevistas y el otro, el efecto. Gíralo. Lo azul es la zona donde conviene estar.

## Un ejemplo resuelto
**Proporción de anuncios falsos.** Se evalúan 1000 programas y 100 funcionan.

Con poder de 80 %: de los 100 que sirven se detectan 80. De los 900 que no sirven, 5 % da falsa alarma: 45. De lo anunciado, esto es falso:
:::anota
$$\frac{\n{1}{45}}{\n{2}{80}+\n{3}{45}}=0.36$$
1 arriba | falsas alarmas
2 abajo | programas que funcionan
3 abajo | otra vez las falsas alarmas
:::

Con poder de 20 %: se detectan 20 y las falsas alarmas siguen siendo 45. De 65 anuncios, 69 % son falsos.

El corte era 0.05 en los dos casos. Cambió el poder.
:::usa condicional c
Es la condicional al revés: de los anunciados, cuántos sirven.
:::

:::repite
- Programas evaluados | 1000 | 1000 | 1000 | 2000
- Los que funcionan | 100 | 200 | 100 | 400
- Poder, en % | 80 | 80 | 50 | 60
- Aciertos :: los que funcionan, por el poder | 80 | 160 | 50 | [240]
- Falsas alarmas :: 5 % de los que no funcionan | 45 | 40 | [45] | [80]
- Proporción de anuncios falsos :: las falsas alarmas entre todo lo anunciado | 0.36 | [0.20] | [0.47] | [0.25]
si Falsas alarmas | 50 | 50 | 50 | 100 | Tomaste el 5 % de todos. Solo cuentan los que no funcionan.
si Proporción de anuncios falsos | 0.56 | 0.25 | 0.90 | 0.33 | Dividiste entre los aciertos. Lo anunciado son los aciertos y las falsas alarmas juntos.
:::

## Problemas
### Poder con un efecto de 5 puntos
El efecto que te importa es de 5 puntos y el error estándar de la diferencia será de 2. ¿Qué poder tienes? Responde en porcentaje.
:::respuesta 70.5 0.7 %
Correcto: Φ(2.5 − 1.96) = Φ(0.54).
:::
:::si 99.4
Olvidaste restar el corte: 2.5 − 1.96.
:::
:::si 29.5
Ese es β, la probabilidad de no detectarlo.
:::
:::pista
¿Cuántos errores estándar mide el efecto? ¿Cuánto pasa del corte?
:::
:::solución
:::anota
$$\Phi\Bigl(\n{1}{\frac52}-\n{2}{1.96}\Bigr)=\Phi(\n{3}{0.54})\approx0.705$$
1 arriba | el efecto, en errores estándar
2 abajo | el corte
3 arriba | lo que sobra después del corte
:::
:::
### Muestra para la mitad del efecto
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
:::anota
$$\n{1}{36}\cdot\n{2}{2^2}=144$$
1 arriba | los que ya hacían falta
2 abajo | el efecto es la mitad, y va al cuadrado
:::
:::
### Estudio con poder de 35 %
Un estudio con poder de 35 % no encuentra un efecto significativo. ¿Qué puedes decir?
:::opciones
- Casi nada, el poder es muy bajo :: Correcto. Aun si el efecto existe, se pierde 65 de cada 100 veces. La falta de anuncio era lo esperable en los dos casos.
- Que el programa no funciona :: Con ese poder, no encontrarlo es lo más común también cuando funciona.
- Que hay 35 % de probabilidad de que funcione :: El poder supone que el efecto existe. No dice qué tan probable es que exista.
:::
:::pista
Si el efecto existiera, ¿qué tan seguido saldría esto?
:::
:::solución
La primera. Lo útil es mirar el intervalo y ver qué efectos no quedan descartados.
:::
### Porcentaje de anuncios falsos
De 500 ideas que se prueban, 50 son ciertas. Todos los estudios tienen poder de 60 % y usan 0.05. ¿Qué porcentaje de los anuncios es falso?
:::respuesta 42.86 0.2 %
Correcto: 22.5 de 52.5.
:::
:::si 5 denominador
Ese es el porcentaje de las ideas falsas que se anuncian. Aquí preguntan al revés: de lo anunciado, cuánto es falso.
:::
:::si 57.14
Esos son los ciertos.
:::
:::pista
Cuenta por separado: ciertas detectadas y falsas alarmas.
:::
:::solución
Ciertas detectadas: $50\cdot0.6=30$. Falsas alarmas: $450\cdot0.05=22.5$.
:::anota
$$\frac{\n{1}{22.5}}{\n{2}{30+22.5}}\approx0.429$$
1 arriba | los anuncios falsos
2 abajo | todos los anuncios
:::
:::
### Poder calculado con el efecto observado
Un estudio obtiene $p=0.05$ exacto. Alguien calcula después el poder con el efecto observado. Muestra que siempre da cerca de 50 % y explica por qué no agrega nada.
:::pista
Con $p=0.05$, ¿cuánto vale $\hat\delta/\operatorname{SE}$?
:::
:::solución
$p=0.05$ quiere decir $|\hat\delta|=1.96\operatorname{SE}$. Si pones ese valor como $\delta$, $k-1.96=0$ y $\Phi(0)=0.5$. Más el segundo sumando, $\Phi(-3.92)$, que es casi cero. El poder así calculado depende solo del valor p: es el mismo número escrito de otra manera.
:::

## Cuándo no vale
- **El poder no se calcula después con lo que salió.** Se calcula con el efecto más chico que te importaría.
- **No es la probabilidad de que tu estudio salga significativo.** Para eso falta saber qué tan probable es ese efecto: ve [[efecto-esperable|efecto que se puede esperar]].
- **Con sorteo por manzanas,** el error estándar es otro, más grande. Usarlo mal infla el poder.
- **No protege del sesgo.** Un estudio enorme y mal comparado detecta con mucho poder algo que no es el efecto.
- **Un resultado significativo de un estudio con poco poder suele exagerar el efecto.** Al juntar varios se nota: ve [[sesgo-publicacion|sesgo de publicación]].
- **Para un diseño sin fórmula** se ensaya el estudio en la computadora: [[poder-simulacion]].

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
