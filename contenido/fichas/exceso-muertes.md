---
en: excess mortality
simbolos: ["D̄", "D"]
alias: [exceso de muertes, exceso de mortalidad, sobremortalidad, muertes esperadas, sinadef, muertes por covid, excess deaths, excess mortality]
preguntas: ["¿Cuántas personas murieron de verdad en una epidemia?", "¿Qué hago si no se registró la causa de muerte?"]
respuesta: "Son las muertes que hubo menos las que se esperaban en un año normal. Sirve cuando muchas muertes no tienen la causa bien registrada."
formula: |
  $$\text{exceso}=\n{1}{D}-\n{2}{\bar D}$$
  1 abajo | muertes de este año, por cualquier causa
  2 abajo | promedio de los años de antes
  lee | lo que hubo menos lo que se esperaba.
figura: exceso-muertes
apuesta:
  p: "Las muertes de una región suben 200 cada año, sin epidemia. Se toma como esperado el promedio de los tres años anteriores. ¿Qué pasa con el exceso?"
  o: ["Sale mayor que el real", "Sale bien", "Sale menor que el real"]
  x: "El promedio corresponde al año del medio, y este año ya tocaban más muertes. Parte de la subida normal se cuenta como exceso."
confunde:
  - [acumulacion, "**\"El exceso de muertes son las muertes por la epidemia.\"** Es falso: también entran quienes murieron de otra cosa porque el hospital estaba lleno, y se restan las que se evitaron, como accidentes. La otra ficha mide casos de más junto a un corte. Aquí, las muertes de más en un periodo."]
---
## Notación
Una región tuvo 5000, 5200 y 5400 muertes en tres años normales. Este año hubo 9600. Son datos inventados.

- $D$ | **Muertes de este año,** por cualquier causa. | $9600$
- $k$ | **Años normales que se usan de base.** | $3$
- $D_j$ | **Muertes del año $j$ de la base.** | $5000,\;5200,\;5400$
- $\bar D$ | **Promedio de la base.** Es lo que se esperaba. | $5200$
- $g$ | **Cuánto suben las muertes cada año** sin epidemia. | $200$

### Símbolos de fichas anteriores
- $\sigma$ | **Desviación estándar** de las muertes de un año a otro, sin contar la subida. | Para el ejemplo, $100$

## Definición y supuestos
El exceso es $D-\bar D$. Para leerlo como el efecto de algo que pasó este año:
1. **La base son años normales.** Sin otra epidemia ni un terremoto.
1. **Se registra la misma parte de las muertes** en todos los años.
1. **No hay tendencia,** o se corrige.
1. Lo que varía un año no depende de lo que varió otro.

## Teorema
### a. Un año normal
Si no pasó nada y no hay tendencia, el exceso es cero en promedio.
### b. Lo que puede salir por azar
:::anota
$$V(D-\bar D)=\sigma^2\Bigl(\n{1}{1}+\n{2}{\frac1k}\Bigr)$$
1 arriba | lo que varía este año
2 abajo | lo que varía el promedio de la base
:::
### c. Con una tendencia
Si cada año hay $g$ muertes más, el exceso sale, en promedio, $\dfrac{g(k+1)}2$ más grande que el real.

## Demostración
**El plan.** Cada año normal se escribe como un nivel más algo de azar. Se resta el promedio de la base y se ve qué queda. Para (c) se agrega una subida por año y se cuenta a cuántos años de distancia está el promedio.

### 1. La resta en un año normal
Sin tendencia, todos los años tienen el mismo valor esperado. El promedio de la base también. Al restar, se cancelan:
:::anota
$$E(D)-E(\bar D)=\n{1}{\mu}-\n{2}{\mu}=0$$
1 arriba | muertes esperadas en un año cualquiera
2 abajo | el promedio de $k$ años iguales es el mismo
:::
**Queda probado (a).**
:::usa esperanza ficha
El promedio de una suma es la suma de los promedios.
:::
:::cuenta En la región
Si los tres años hubieran sido iguales a 5200 y este también, el exceso sería 0.
:::
### 2. El azar de los dos lados
Este año y la base son años distintos, y sus variaciones no dependen una de otra. Las varianzas se suman aunque se reste:
:::anota
$$V(D-\bar D)=\n{1}{\sigma^2}+\n{2}{\frac{\sigma^2}k}$$
1 arriba | un solo año
2 abajo | promedio de $k$ años
:::
**Queda probado (b).**
:::usa var-combinacion ficha
Restar una variable independiente también suma su varianza.
:::
:::cuenta En la región
$100^2\cdot\tfrac43=13\,333$, y su raíz es 115. Un exceso de 4400 no sale por azar.
:::
### 3. La distancia al promedio
Con una subida de $g$ por año, el año $j$ tiene $a+gj$ muertes esperadas, con $a$ fijo. Los años de la base van de 1 a $k$, y su promedio es el de la mitad:
:::anota
$$E(\bar D)=a+g\,\n{1}{\frac{k+1}2}\qquad E(D)=a+g\,\n{2}{(k+1)}$$
1 abajo | la mitad de la fila de 1 a $k$
2 abajo | este es el año que sigue
:::
La diferencia es $g\,\frac{k+1}2$, y no viene de la epidemia. **Queda probado (c).**
:::usa sumatorias
La suma de 1 a $k$ es $\frac{k(k+1)}2$. Dividida entre $k$, queda $\frac{k+1}2$.
:::
:::cuenta En la región
$200\cdot\tfrac42=400$. El promedio es del segundo año, y este año está a dos de distancia.
:::

## Un ejemplo resuelto
Con el promedio de la base:
:::anota
$$\n{1}{9600}-\n{2}{5200}=4400$$
1 arriba | lo que hubo
2 abajo | promedio de tres años
:::
Pero las muertes subían 200 por año. Este año tocaban 5600, y el exceso es $9600-5600=4000$. **De los 4400, 400 eran la subida de siempre.**

**El caso del Perú.** Entre marzo de 2020 y junio de 2021 se registraron 349 756 muertes por todas las causas. Un estudio calculó un exceso de 183 237. Las confirmadas con prueba de laboratorio eran 100 955: poco más de la mitad. El 31 de mayo de 2021, un grupo técnico amplió los criterios y la cifra oficial pasó a 180 764, más del doble de la anterior. El exceso ya mostraba ese tamaño.

## Problemas
### Exceso con tres años de base
Un distrito tuvo 800, 820 y 840 muertes en tres años. Este año, 1300. ¿Cuál es el exceso, con el promedio como base?
:::respuesta 480
Correcto.
:::
:::si 460
Usaste solo el último año. Se pidió el promedio.
:::
:::si 500
Usaste solo el primer año.
:::
:::pista
El promedio de la base es 820.
:::
:::solución
$$1300-\frac{800+820+840}3=1300-820=480$$
:::
### Error por azar
En una provincia, las muertes varían de un año a otro con desviación estándar 60. Se usan 4 años de base. ¿Cuál es el error estándar del exceso?
:::respuesta 67.1 0.2
Correcto.
:::
:::si 60
Falta lo que varía el promedio de la base.
:::
:::si 30
Ese es solo el del promedio de la base. Este año también varía.
:::
:::pista
$60\sqrt{1+\tfrac14}$.
:::
:::solución
$$60\sqrt{1.25}=67.1$$
Un exceso de 70 en esa provincia podría ser azar.
:::
### Subida de siempre
La población envejece y cada año mueren 50 personas más. Se usa el promedio de los 5 años anteriores. ¿Cuántas muertes de más se atribuyen, por error, a lo que pasó este año?
:::respuesta 150
Correcto.
:::
:::si 50
Esa es la subida de un año. El promedio de la base está a tres años de distancia.
:::
:::si 300
Falta dividir entre 2: el promedio corresponde al año del medio.
:::
:::pista
$50\cdot\dfrac{5+1}2$.
:::
:::solución
$$50\cdot3=150$$
Con más años de base, este error crece. Se corrige ajustando una recta.
:::
### Muertes sin prueba
En una región hubo 900 muertes confirmadas por laboratorio y un exceso de 2100. ¿Qué se puede decir?
:::opciones
- Que faltan por explicar 1200 muertes, entre casos sin prueba y otras causas :: Correcto. El exceso no separa unas de otras.
- Que hubo 1200 muertes por la enfermedad sin confirmar :: Algunas pueden ser de personas que no encontraron cama por otra causa.
- Que el exceso está mal, porque la prueba es más segura :: La prueba es segura para quien la tuvo. Muchos murieron sin ella.
:::
:::pista
¿Qué muertes entran en el exceso?
:::
:::solución
La primera. Se informan las dos cifras, con lo que mide cada una.
:::

## Cuándo no vale
- **El registro cambió.** Si este año se registran más muertes que antes, el exceso sube sin que muera más gente. En el Perú, la parte registrada varía por región.
- **La base incluye un año raro.** Una epidemia anterior infla lo esperado.
- **El lugar es chico.** Con 20 muertes al año, un exceso de 5 es normal: [[distritos-chicos|tasas en distritos chicos]].
- **La población cambió mucho.** Se compara con tasas por edad: [[ajuste-edad|ajuste por edad]].
- **Dividir las muertes entre los casos** es otra cuenta, con sus propios errores: [[letalidad]].

## En R
```r
base <- c(5000, 5200, 5400); hoy <- 9600
hoy - mean(base)                                             # 4400
r <- lm(m ~ a, data.frame(m = base, a = 1:3))
hoy - unname(predict(r, data.frame(a = 4)))                  # 4000
round(c(100 * sqrt(1 + 1/3), 60 * sqrt(1 + 1/4)), 1)         # 115.5 67.1
```

## Para el informe
:::anota
"Entre marzo y diciembre {1:murieron 4000 personas más de lo esperado}, {2:según la tendencia de 2017 a 2019}. {3:La cifra incluye muertes por otras causas que la epidemia agravó}."
1 arriba | el exceso
2 abajo | contra qué se compara
3 abajo | lo que no separa
:::

## Dónde leerlo
- <a href="https://scielosp.org/pdf/rpsp/2022.v46/e53/es" target="_blank" rel="noreferrer">Exceso de mortalidad en el Perú, 2020 y 2021</a>, abierto y en español. Método y cifras. Ese estudio no resta el promedio, sino el límite superior de su intervalo, y por eso su exceso es más prudente.
- <a href="https://larepublica.pe/domingo/2021/06/06/la-dura-tarea-de-contar-nuestros-muertos/" target="_blank" rel="noreferrer">La República, junio de 2021</a>. Cómo cambió la cifra oficial y los siete criterios.

## Explícalo sin mirar
1. Qué muertes entran en el exceso y cuáles no se pueden separar.
1. Por qué el error tiene dos partes.
1. Hacia dónde se equivoca el promedio si las muertes venían subiendo.
1. Qué pasa si mejora el registro.
:::modelo Hacia dónde se equivoca el promedio si las muertes venían subiendo.
El promedio de los años de antes corresponde al año del medio. Este año ya tocaban más muertes, aunque no pasara nada.
- Lo esperado queda muy bajo.
- El exceso sale más grande que el real.
- Con más años de base, la distancia crece.
falta | Decir cómo se corrige: se ajusta una recta a la base y se lee el valor de este año.
:::
