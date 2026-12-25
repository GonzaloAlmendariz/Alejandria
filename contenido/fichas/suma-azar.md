---
en: random sums, Wald's identity
simbolos: []
alias: [suma aleatoria, random sum, identidad de Wald, Wald's equation, distribución compuesta, compound distribution, Poisson compuesta, total con número de casos al azar]
preguntas: ["No sé cuántos vendrán ni cuánto gastará cada uno. ¿Cuánto varía el total?", "¿Cómo presupuesto si cambian la cantidad y el monto?"]
respuesta: "Si tampoco se sabe cuántos casos habrá, el total varía por dos motivos: los montos y la cantidad. Muchas veces la cantidad pesa más."
formula: |
  $$V(S)=\n{1}{E(N)\,\sigma^2}+\n{2}{V(N)\,\mu^2}$$
  1 arriba | porque los montos son distintos
  2 abajo | porque no se sabe cuántos serán
  lee | la varianza del total es el promedio de ene por sigma al cuadrado, más la varianza de ene por mu al cuadrado.
figura: suma-azar
calculadora: suma-azar
apuesta:
  p: "Una posta atiende unos 20 pacientes por día, con un gasto de 50 soles cada uno. ¿Qué hace variar más el gasto del día?"
  o: ["Cuántos pacientes llegan", "Cuánto gasta cada uno", "Las dos cosas por igual"]
  x: "Con estos números, casi tres cuartas partes de la varianza vienen de la cantidad."
confunde:
  - [error-estandar, "Allí la cantidad de casos es fija y se conoce. Aquí también es incierta."]
  - [amigos-amigos, "En esa ficha los grupos grandes salen más veces. Aquí se suma todo lo que llega, sin elegir a nadie."]
---
## Notación
Una posta recibe, en promedio, 20 pacientes por día, con una varianza de 20. Cada paciente cuesta 50 soles en promedio, con una desviación de 30. Son datos inventados.
- $N$ | **Cuántos pacientes llegan** en un día. No se sabe antes. | cerca de $20$
- $X_i$ | **El costo del paciente** número $i$. |
- $S$ | **El costo total del día:** $X_1+\dots+X_N$. | cerca de $1000$

### Símbolos de fichas anteriores
- $\mu,\;\sigma$ | **Promedio y desviación de un costo.** | $50$ y $30$
- $E(\,),\;V(\,)$ | **El promedio esperado y la varianza.** |
- $E(S\mid N)$ | **El promedio del total cuando se sabe cuántos vienen.** | $50N$

## Definición y supuestos
Una **suma al azar** tiene un número de sumandos que también es al azar.

Se supone que:
1. Los costos vienen de la misma población y no dependen unos de otros.
1. La cantidad de pacientes no dice nada del costo de cada uno.

## Teorema
### a. El total esperado
$E(S)=E(N)\,\mu$.
### b. Cuánto varía
:::anota
$$V(S)=\n{1}{E(N)\sigma^2}+\n{2}{V(N)\mu^2}$$
1 arriba | variación dentro de los días con igual cantidad
2 abajo | variación entre días con distinta cantidad
:::

## Demostración
**El plan.** Se separan los días según cuántos pacientes llegaron. Con la cantidad fija, es una suma común. Después se juntan los días.

### 1. Con la cantidad fija
Si llegan $N$ pacientes, el total esperado es $N\mu$ y su varianza es $N\sigma^2$, porque los costos no dependen unos de otros.
:::cuenta Un día de 20
$20\cdot50=1000$ soles, con una varianza de $20\cdot900=18\,000$.
:::
### 2. Promediar los días
El promedio de los promedios es $E(N\mu)=E(N)\mu$. **Queda probado (a).**
:::usa promedio-grupo
El promedio de todos es el promedio de los promedios de grupo, con su tamaño.
:::
### 3. Las dos partes de la varianza
La varianza total es el promedio de la varianza dentro de cada grupo más la varianza entre los promedios de grupo:
$$V(S)=E(N\sigma^2)+V(N\mu)=E(N)\sigma^2+V(N)\mu^2$$
**Queda probado (b).**
:::usa entre-dentro
La variación total es la de dentro más la de entre grupos.
:::
:::cuenta La posta
$20\cdot900+20\cdot2500=18\,000+50\,000=68\,000$. La desviación es de 261 soles.
:::

## Un ejemplo resuelto
Cuánto dinero tener en caja para un día:

| Cuenta | Desviación | Promedio más 2 desviaciones |
|:--|--:|--:|
| Como si siempre vinieran 20 | 134 | 1268 |
| Con la cantidad al azar | 261 | 1522 |

:::anota
$$\frac{\n{1}{50\,000}}{\n{2}{68\,000}}=74\,\%$$
1 arriba | por la cantidad de pacientes
2 abajo | la varianza completa
:::

**Con la primera cuenta faltaría dinero muchos días.** Y dice dónde trabajar: tarifas más parejas bajan poco la incertidumbre. Citas programadas, que hacen más pareja la cantidad, la bajan mucho.

**Otros totales así:** las víctimas de un año, que son accidentes por víctimas en cada uno. Las ventas, que son clientes por compra. Los reclamos de un seguro.

## Problemas
### Desviación de las ventas
Entran 10 clientes por hora, con una varianza de 4. Cada uno compra 100 soles, con una desviación de 20. ¿Cuál es la desviación de las ventas de una hora?
:::respuesta 209.8 0.5 soles
Correcto.
:::
:::si 63.2
Falta la parte de la cantidad de clientes.
:::
:::si 200
Falta la parte de los montos.
:::
:::pista
$\sqrt{10\cdot400+4\cdot10\,000}$.
:::
:::solución
$\sqrt{4000+40\,000}=\sqrt{44\,000}=209.8$. Casi toda viene de cuántos entran.
:::
### Personas en una encuesta de hogares
Se visitan 200 viviendas y contesta el 60 %. En cada una viven 3 personas en promedio, sin relación con contestar. ¿Cuántas personas se espera en la muestra?
:::respuesta 360 1
Correcto.
:::
:::si 600
Contaste también las viviendas que no contestan.
:::
:::si 120
Esas son las viviendas.
:::
:::pista
Viviendas que contestan por personas en cada una.
:::
:::solución
$200\cdot0.6\cdot3=360$.
:::
### Pacientes y apuro
Los días con muchos pacientes se atiende rápido y se gasta menos en cada uno. ¿Qué pasa con la fórmula?
:::opciones
- No vale: la cantidad y el costo están relacionados :: Correcto. Se calcula el total de cada día y se mira su variación.
- Vale igual, porque usa promedios :: Hasta el total esperado puede salir mal si van juntos.
- Solo falla el promedio, no la varianza :: Las dos usan que no hay relación.
:::
:::pista
Segundo supuesto.
:::
:::solución
Aquí el total varía menos de lo que dice la fórmula: los días llenos se compensan con costos bajos. Si fuera al revés, variaría más.
:::
### Cantidad de Poisson
Si $N$ es de Poisson con promedio $\lambda$, demuestra que $V(S)=\lambda E(X^2)$.
:::pista
En una Poisson, $V(N)=E(N)=\lambda$.
:::
:::solución
$V(S)=\lambda\sigma^2+\lambda\mu^2=\lambda(\sigma^2+\mu^2)=\lambda E(X^2)$. En la posta: $20\cdot(900+2500)=68\,000$. Un gasto muy alto pesa por su cuadrado, así que unos pocos pacientes caros explican mucha variación.
:::

## Cuándo no vale
- **Si se para cuando el total ya alcanza,** la cantidad depende de los montos. El promedio (a) todavía vale si se decide solo con lo ya visto. La varianza (b), no.
- **Con pocos casos y montos muy inclinados,** el total no tiene forma de campana. Dos desviaciones no cubren 95 %.
- **Si los días se parecen a sus vecinos,** como en una epidemia, sumar una semana varía más que siete días sueltos.

## En R
```r
c(20 * 50, sqrt(20 * 30^2 + 20 * 50^2))             # 1000 y 260.8
set.seed(1)
total <- replicate(20000, sum(rgamma(rpois(1, 20), shape = (50 / 30)^2, scale = 30^2 / 50)))
round(c(mean(total), sd(total)))                    # cerca de 1000 y 261
```

## Para el informe
"El gasto diario esperado es de 1000 soles. Tres cuartas partes de su variación se deben a cuántos pacientes llegan, y no a cuánto cuesta cada uno."

## Dónde leerlo
Wikipedia da <a href="https://en.wikipedia.org/wiki/Wald%27s_equation" target="_blank" rel="noreferrer">la identidad de Wald y varios casos donde falla</a> porque la cantidad depende de los montos. En inglés.

## Explícalo sin mirar
1. De dónde salen las dos partes de la varianza.
1. Cuál de las dos se puede bajar con citas programadas.
1. Qué pasa si los días llenos se atiende más rápido.
:::modelo De dónde salen las dos partes de la varianza.
Se juntan los días en que llegó la misma cantidad de pacientes. Dentro de cada grupo de días el total cambia porque los costos cambian: es la primera parte. Entre grupos cambia porque un día de 30 pacientes cuesta más que uno de 10: es la segunda. La variación total es la de dentro más la de entre grupos.
- Dentro: misma cantidad, distintos costos.
- Entre: distinta cantidad de pacientes.
- Las dos se suman.
falta | Decir que la cantidad de pacientes solo cambia el promedio.
:::
