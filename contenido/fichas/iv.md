---
en: instrumental variables, two-stage least squares, exclusion restriction
simbolos: [Z, IV, 2SLS]
alias: [variables instrumentales, instrumento, instrumental variables, mc2e, mínimos cuadrados en dos etapas, two stage least squares, 2sls, exclusión, restricción de exclusión, relevancia, estimador de wald, endogeneidad, primera etapa, forma reducida]
preguntas: ["¿Qué es una variable instrumental?", "¿Cómo sé si un instrumento es válido?"]
respuesta: "Algo que empuja a participar, y que solo puede cambiar el resultado por esa puerta. Mira cuánto movió el resultado y divide entre cuánto empujó."
formula: '\hat\beta_{IV}=\frac{\operatorname{Cov}(Z,Y)}{\operatorname{Cov}(Z,D)}'
figura: iv
calculadora: iv
apuesta:
  p: "Se sortean vales para una capacitación. El sorteo es perfecto. ¿Basta eso para usar el vale como instrumento?"
  o: ["No, el vale tampoco debe actuar por otra vía", "Sí, el sorteo garantiza todo", "Sí, si la muestra es grande"]
  x: "Si el vale también trae un bono de pasaje, el ingreso cambia por otra puerta. El sorteo no protege de eso."
confunde:
  - [ofrecido, "La misma cuenta con dos grupos. Aquí el empujón puede ser cualquier variable, y casi nunca la sorteaste tú."]
  - [omitida, "Un control tapa el camino que conoces. Un instrumento sirve aunque no sepas qué falta."]
---
## Notación
- $D$ | **La participación,** o la causa que te interesa. |
- $Z$ | **El instrumento.** | ganar un vale
- $u$ | **Todo lo demás que mueve $Y$,** medido o no. |
- $\pi$ | **Primera etapa.** Cuánto mueve $Z$ a $D$. | $0.6-0.2=0.4$
- $\rho$ | **Forma reducida.** Cuánto mueve $Z$ a $Y$. | $60$ soles
- $\beta$ | **El efecto de $D$.** | $60/0.4=150$

## Definición y supuestos
$$Y=\alpha+\beta D+u$$
Si $D$ y $u$ están relacionadas, la regresión común se equivoca. $Z$ sirve de instrumento si:
1. **Empuja:** $\operatorname{Cov}(Z,D)\ne0$. Se ve en los datos.
1. **No tiene otra puerta:** $\operatorname{Cov}(Z,u)=0$. Reúne dos cosas: que $Z$ se repartió como al azar, y que solo actúa a través de $D$ (la **exclusión**). **No se puede probar con los datos.**

Si el efecto cambia de persona a persona hace falta, además, que $Z$ no empuje a nadie en sentido contrario.

## Teorema
### a. El cociente
$$\beta=\frac{\operatorname{Cov}(Z,Y)}{\operatorname{Cov}(Z,D)}$$
### b. Con un instrumento de sí o no
$$\beta=\frac{E[Y\mid Z=1]-E[Y\mid Z=0]}{E[D\mid Z=1]-E[D\mid Z=0]}=\frac\rho\pi$$
Si los efectos varían, ese número es el promedio en los **cumplidores**.
### c. Si hay otra puerta
Si $Z$ cambia $Y$ directamente en $\gamma$, el cociente da $\beta+\dfrac\gamma\pi$.

## Demostración
### 1. Tomar covarianzas con $Z$
$$\operatorname{Cov}(Z,Y)=\beta\operatorname{Cov}(Z,D)+\operatorname{Cov}(Z,u)$$
El último es cero por (2). Divide, que por (1) se puede. **Queda probado (a).**
:::usa covarianza
La covarianza reparte sumas, y con una constante es cero.
:::
:::nota Compara con la regresión común
Con $D$ en lugar de $Z$ sale $\beta+\tfrac{\operatorname{Cov}(D,u)}{V(D)}$. El último término es el sesgo que el instrumento esquiva.
:::
### 2. Dos grupos
Si $Z$ vale 0 o 1 y $q=P(Z=1)$,
$$\operatorname{Cov}(Z,Y)=q(1-q)\bigl(E[Y\mid1]-E[Y\mid0]\bigr)$$
Lo mismo con $D$. Al dividir, $q(1-q)$ se cancela. **Queda probado (b).** La lectura por cumplidores está demostrada en la ficha de lo ofrecido y lo recibido.
:::usa ofrecido
Quienes participan siempre o nunca no aportan a ninguna de las dos diferencias.
:::
:::cuenta Los vales
$\dfrac{1060-1000}{0.60-0.20}=\dfrac{60}{0.4}=150$.
:::
### 3. La otra puerta
Ahora $Y=\alpha+\beta D+\gamma Z+u$. Repite el paso 1: aparece $\gamma V(Z)$ arriba. Al dividir, $\gamma\,\tfrac{V(Z)}{\operatorname{Cov}(Z,D)}=\tfrac\gamma\pi$, porque $\pi$ es la pendiente de $D$ sobre $Z$. **Queda probado (c).**
:::cuenta Un bono de pasaje
El vale trae 10 soles por otra vía: el error no es 10, es $10/0.4=25$.
:::
:::nota Un empujón débil agranda todo
Con $\pi=0.02$, esos 10 soles serían 500.
:::

## Un ejemplo resuelto
Se sortean 500 vales entre 1000 jóvenes.

| | Ganó vale | No ganó |
|---|---|---|
| Se capacitó | 60 % | 20 % |
| Ingreso | 1060 | 1000 |

- **Forma reducida:** 60 soles. Es el efecto de ganar un vale.
- **Primera etapa:** 0.40.
- **Efecto de capacitarse,** en quienes fueron gracias al vale: 150 soles.

**La comparación ingenua,** capacitados contra no capacitados, daba 220. Se anotan más los que ya buscaban trabajo con ganas.

**¿Se puede creer?** Que hubo sorteo se verifica. Que el vale no hizo nada más, se argumenta: ¿traía pasaje, certificado, contactos? Escribe la lista.

**En dos etapas.** Es lo mismo: predice $D$ con $Z$, y usa esa predicción en la regresión de $Y$. Con controles se hace así, con un programa que calcula bien el error.

## Problemas
### Calcular
Quienes viven cerca de un centro se capacitan 30 puntos más que quienes viven lejos, y ganan 45 soles más. ¿Cuál es el cociente?
:::respuesta 150
Correcto. Otra cosa es si la distancia es un buen instrumento.
:::
:::si 13.5
Multiplicaste. Se divide.
:::
:::pista
$45/0.30$.
:::
:::solución
$150$. Pero cerca del centro también hay más empleo: la distancia tiene otra puerta.
:::
### Cuánto pesa otra puerta
$\pi=0.25$ y el instrumento, por otra vía, sube $Y$ en 5. ¿Cuánto se aleja el cociente del efecto real?
:::respuesta 20
Correcto.
:::
:::si 5
El desvío también se divide entre la primera etapa.
:::
:::si 1.25
Se divide, no se multiplica.
:::
:::pista
$\gamma/\pi$.
:::
:::solución
$5/0.25=20$.
:::
### El error estándar
La forma reducida es 60 con error de 20, y $\pi=0.4$ se conoce muy bien. ¿Cuál es, más o menos, el error estándar del cociente?
:::respuesta 50
Correcto. El efecto es 150 con error de 50: el mismo cociente de 3 que tenía la forma reducida.
:::
:::si 8
Se divide entre 0.4.
:::
:::pista
Dividir un estimador entre una constante divide su error.
:::
:::solución
$20/0.4=50$.
:::
### ¿Cuál convence?
Quieres el efecto de hacer servicio militar sobre el delito. ¿Qué instrumento es mejor?
:::opciones
- Un sorteo por número de documento que decide a quién llaman :: Correcto. Es el que se usó en Argentina. Queda por discutir si ser llamado cambia algo más.
- Tener un padre militar :: Cambia la crianza, el barrio y el ingreso. Muchas puertas.
- Haber querido hacer el servicio :: Es justo lo que no se puede comparar.
:::
:::pista
¿Cuál no eligió nadie?
:::
:::solución
La primera.
:::
### Lo que sí se puede revisar
La exclusión no se prueba. ¿Qué podrías mirar en los datos que la ponga en duda?
:::pista
Busca un grupo al que el instrumento no pudo empujar.
:::
:::solución
Tres cosas. Si $Z$ se relaciona con características previas, no se repartió al azar. Si $Z$ cambia $Y$ en un grupo donde $D$ era imposible, hay otra puerta. Y si con dos instrumentos distintos salen efectos muy distintos, o alguno falla o hablan de cumplidores distintos.
:::

## Cuándo no vale
- **Habla de los cumplidores,** no de todos. Otro instrumento puede dar otro número, y los dos estar bien.
- **Con un empujón débil** el cociente es ruido. Mira [[debil|instrumento débil]].
- **"No significativo en la primera etapa"** quiere decir que no hay instrumento.

## En R
```r
library(estimatr)
iv_robust(ingreso ~ capacitado | vale, data = base)

m1 <- lm(capacitado ~ vale, base)          # primera etapa
m2 <- lm(ingreso ~ vale, base)             # forma reducida
coef(m2)["vale"] / coef(m1)["vale"]        # el mismo número

(1060 - 1000) / (0.60 - 0.20)              # 150
```

## Para el informe
"El vale, asignado por sorteo, elevó la capacitación en 40 puntos y el ingreso en 60 soles. Entre quienes se capacitaron gracias al vale, el efecto es de 150 soles. Se supone que el vale no influyó por otra vía."

## Dónde leerlo
- J-PAL resume el <a href="https://www.povertyactionlab.org/print/pdf/node/1593?lang=en" target="_blank" rel="noreferrer">servicio militar y el delito en Argentina</a>, en inglés.
- Cunningham, en <a href="https://mixtape.scunning.com/" target="_blank" rel="noreferrer">The Mixtape</a>, dedica un capítulo a los instrumentos.

## Explícalo sin mirar
1. Las dos condiciones, y cuál no se puede probar.
1. Por qué se divide.
1. Qué le hace una segunda puerta al resultado.
1. Un instrumento posible para algo que hayas estudiado, y sus puertas.
