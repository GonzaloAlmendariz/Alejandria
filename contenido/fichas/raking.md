---
en: raking, iterative proportional fitting
simbolos: ["a_i", "b_j"]
alias: [ajuste por rondas, raking paso a paso, rake weights, ajuste proporcional iterativo, ponderar por márgenes, ajustar por sexo y luego por edad, pesos de rastrillo]
preguntas: ["¿Cómo se ajusta por sexo y edad si no tengo el cruce?", "¿Por qué se repite varias veces?"]
respuesta: "Se corrigen los pesos por una variable, luego por la otra, y se vuelve a empezar. En pocas vueltas la muestra coincide con los dos totales."
formula: |
  $$w'_{ij}=\n{1}{w_{ij}}\cdot\frac{\n{2}{M_i}}{\n{3}{\sum_jw_{ij}}}$$
  1 abajo | peso que había
  2 arriba | total que debe sumar la fila
  3 abajo | total que suma ahora
  lee | el peso nuevo es el que había, por lo que la fila debe sumar, dividido entre lo que suma.
figura: raking
apuesta:
  p: "Ajustaste por sexo y quedó exacto. Después ajustas por edad. ¿Sigue exacto el sexo?"
  o: ["No, se mueve un poco y hay que repetir", "Sí, ya estaba listo", "No, y nunca se logran los dos"]
  x: "Cada ajuste desarma algo del anterior. Cada vuelta lo desarma menos."
confunde:
  - [calibracion, "**\"Hay que conocer cuántas mujeres jóvenes hay.\"** Es falso. Alcanza con saber cuántas mujeres y cuántos jóvenes, por separado. La otra ficha explica la idea general de ajustar a totales. Aquí está el procedimiento más usado, vuelta por vuelta."]
---
## Notación
Los pesos de una muestra se suman en una tabla de sexo por edad. La población tiene 60 mujeres y 40 hombres, 50 jóvenes y 50 mayores.

- $w_{ij}$ | **Suma de pesos en la casilla:** fila $i$, columna $j$. | $20,30$ y $10,40$
- $M_i$ | **Total que debe sumar la fila.** | $60$ y $40$
- $C_j$ | **Total que debe sumar la columna.** | $50$ y $50$
- $a_i,\;b_j$ | **Por cuánto se multiplicó** la fila $i$ y la columna $j$, en todas las vueltas. |
- $m_{ij}$ | **Una tabla que ya cumple los totales.** |
- $D$ | **Distancia** de los pesos a esa tabla. | $0$ si son iguales

### Símbolos de fichas anteriores
- $\sum_j$ | **Suma** por todas las columnas de la fila. |
- $\log$ | **Logaritmo.** Convierte productos en sumas. |

## Definición y supuestos
1. Se conocen los totales de cada variable, y todas suman la misma población.
1. En la muestra hay alguien en cada categoría.
1. Existe una tabla que cumple todos los totales, sin gente donde la muestra no tiene a nadie.

**Una vuelta** es corregir las filas y después las columnas. Se repite hasta que todo coincida.

## Teorema
### a. Cada paso deja exacta su variable
$$\sum_jw'_{ij}=M_i$$
### b. Lo que no cambia
:::anota
$$\frac{w_{11}\,w_{22}}{w_{12}\,w_{21}}\;\n{1}{\text{no cambia}}$$
1 abajo | la relación entre las dos variables
:::
### c. Nunca se aleja
:::anota
$$D(m,w')=D(m,w)-\n{1}{\sum_iM_i\log\frac{M_i}{W_i}}$$
1 abajo | nunca es negativo
:::
Ahí $W_i=\sum_jw_{ij}$ es lo que suma la fila antes del paso.

## Demostración
**El plan.** Cada paso multiplica filas o columnas enteras. De ahí sale que acierta su total y que no toca la relación entre las variables. Después se mide la distancia a cualquier tabla que cumpla todo, y se ve que cada paso la reduce.

### 1. El total de la fila
Todos los pesos de la fila se multiplican por el mismo número, $M_i/W_i$. La suma también, y queda $W_i\cdot\frac{M_i}{W_i}=M_i$. **Queda probado (a).**
:::usa sumatorias ficha
Un número que no cambia sale de la suma.
:::
:::cuenta Primera corrección, por sexo
Las mujeres suman $50$ y deben ser $60$: se multiplica por $1.2$ y quedan $24$ y $36$. Los hombres suman $50$ y deben ser $40$: por $0.8$ quedan $8$ y $32$.
:::
### 2. La relación entre las variables
Después de cualquier número de pasos, $w'_{ij}=a_i\,b_j\,w_{ij}$. En el cociente de (b), arriba quedan $a_1b_1a_2b_2$ y abajo $a_1b_2a_2b_1$. Son lo mismo y se cancelan. **Queda probado (b).**
:::usa si-no ficha
Ese cociente es la razón de momios de la tabla.
:::
:::cuenta Antes y después
$\frac{20\cdot40}{30\cdot10}=2.67$ y $\frac{24\cdot32}{36\cdot8}=2.67$.
:::
### 3. La distancia
Se mide con $D(m,w)=\sum m_{ij}\log\frac{m_{ij}}{w_{ij}}$. Al multiplicar $w_{ij}$ por $M_i/W_i$, a cada término se le resta $m_{ij}\log\frac{M_i}{W_i}$. Al sumar por fila, los $m_{ij}$ suman $M_i$.
$$D(m,w')=D(m,w)-\sum_iM_i\log\frac{M_i}{W_i}$$
:::usa log ficha
El logaritmo de un producto es la suma de los logaritmos.
:::
:::cuenta En la primera corrección
$60\log\frac{60}{50}+40\log\frac{40}{50}=10.94-8.93=2.01$.
:::
### 4. Por qué lo que se resta no es negativo
Para todo número positivo, $\log x\ge1-\frac1x$. Con $x=M_i/W_i$, cada término es al menos $M_i-W_i$. Las $M_i$ y las $W_i$ suman la misma población, así que el total es al menos $0$. **Queda probado (c).**
:::usa log ficha
La curva del logaritmo queda siempre por encima de $1-\frac1x$, y la toca en $1$.
:::
:::cuenta En la primera corrección
Ese mínimo es $(60-50)+(40-50)=0$, y lo que se restó fue $2.01$.
:::

## Un ejemplo resuelto
Son datos inventados. Se sigue con las columnas. Los jóvenes suman $24+8=32$ y deben ser 50. Los mayores suman $36+32=68$ y deben ser 50:

| Después de | Mujer joven | Mujer mayor | Hombre joven | Hombre mayor | Total de mujeres |
|:--|--:|--:|--:|--:|--:|
| Inicio | 20 | 30 | 10 | 40 | 50 |
| Sexo | 24 | 36 | 8 | 32 | 60 |
| Edad | 37.5 | 26.5 | 12.5 | 23.5 | 64 |
| Sexo | 35.2 | 24.8 | 13.9 | 26.1 | 60 |
| Edad | 35.9 | 24.4 | 14.1 | 25.6 | 60.2 |

:::anota
$$37.5=24\cdot\n{1}{\frac{50}{32}}$$
1 arriba | faltaban jóvenes
:::
**En la segunda vuelta, las mujeres suman 60.2 en vez de 60.** Una vuelta más lo arregla. El total de mujeres jóvenes no salió del censo: lo da la relación entre sexo y edad que había en la muestra.

## Problemas
### Primer ajuste
En la muestra, las mujeres suman un peso de 400 y en la población son 500. Una mujer tiene un peso de 12. ¿Cuánto pesa después de ajustar por sexo?
:::respuesta 15
Correcto.
:::
:::si 9.6
Dividiste al revés. Faltan mujeres, así que cada una tiene que pesar más.
:::
:::si 112
Le sumaste a una mujer lo que falta en total.
:::
:::pista
Se multiplica por $500/400$.
:::
:::solución
$$12\cdot\frac{500}{400}=15$$
:::
### Dos ajustes seguidos
Una persona tiene un peso de 10. El ajuste por sexo multiplica el suyo por 1.2. El de edad, después, por 0.5. ¿Con qué peso queda al terminar la vuelta?
:::respuesta 6
Correcto.
:::
:::si 7
Sumaste los cambios. Cada ajuste multiplica el peso que dejó el anterior.
:::
:::si 5
Usaste solo el último ajuste.
:::
:::pista
Primero queda en 12.
:::
:::solución
$$10\cdot1.2\cdot0.5=6$$
:::
### Totales de dos fuentes
El total de personas por sexo suma 900 000 y el total por edad, de otra fuente, suma 950 000. ¿Qué pasa al ajustar?
:::opciones
- Nunca termina: cada paso cambia la población total :: Correcto. Se llevan las dos a la misma población antes de empezar, por ejemplo, usando porcentajes.
- Se queda con el promedio :: Va de uno al otro en cada paso.
- Nada, el programa lo resuelve :: Algunos avisan que no terminó. Otros se detienen en el máximo de vueltas y entregan pesos mal ajustados.
:::
:::pista
¿Pueden cumplirse los dos a la vez?
:::
:::solución
La primera.
:::
### Categoría con muy poca gente
En la muestra hay 3 personas de 80 años o más, el 0.3 %. En la población son el 2 %. ¿Qué conviene?
:::opciones
- Unirlas con las de 70 a 79 antes de ajustar :: Correcto. Si no, cada una pesaría casi siete veces más. Una guía sugiere revisar las categorías con menos del 2 % de la muestra.
- Ajustar igual, para que el censo coincida :: Coincide, y tres personas deciden lo que piensan todos los de esa edad.
- Borrarlas de la base :: Son entrevistas buenas.
:::
:::pista
¿Por cuánto se multiplicaría su peso?
:::
:::solución
La primera. $2/0.3=6.7$.
:::

## Cuándo no vale
- **Demasiadas variables.** Con diez, tarda en terminar y los pesos se vuelven muy distintos. Se eligen las que se relacionan con el tema.
- **Importa el cruce, y no solo los totales.** Si se conoce cuántas mujeres jóvenes hay, se usa ese dato.
- **La relación en la muestra está mal.** Este ajuste la conserva, y con ella su error.
- **Los pesos quedan enormes.** Se les pone un tope dentro del procedimiento. Ve [[recorte|recorte de pesos]].

## En R
```r
w <- matrix(c(20, 30, 10, 40), 2, byrow = TRUE); M <- c(60, 40); C <- c(50, 50)
for (v in 1:2) {
  w <- w * M / rowSums(w);                print(round(w, 1))
  w <- sweep(w, 2, C / colSums(w), "*");  print(round(c(w, mujeres = sum(w[1, ])), 1))
}
w[1, 1] * w[2, 2] / (w[1, 2] * w[2, 1])      # 2.666667
c(12 * 500 / 400, 10 * 1.2 * .5)             # 15 6
# Con una encuesta completa: survey::rake(diseno, list(~sexo, ~edad), list(pob_sexo, pob_edad))
```

## Para el informe
:::anota
"Los pesos se ajustaron {1:por rondas a los totales de sexo, grupo de edad y región del censo}. {2:El ajuste terminó en 6 vueltas, con diferencias menores que 0.1 %}. {3:El peso mayor es 5 veces el menor}."
1 arriba | con qué variables y de qué fuente
2 abajo | terminó de verdad
3 abajo | cuánto se separaron los pesos
:::

## Dónde leerlo
- <a href="https://www.surveypractice.org/article/2953-practical-considerations-in-raking-survey-data" target="_blank" rel="noreferrer">Battaglia, Hoaglin y Frankel (2009)</a>, abierto y en inglés. Consejos para que termine y para elegir categorías.

## Explícalo sin mirar
1. Qué hace un paso y por qué se repite.
1. Qué se conserva de la muestra.
1. Por qué cada paso acerca.
1. Cuándo no termina.
:::modelo Qué hace un paso y por qué se repite.
Un paso multiplica los pesos de cada categoría para que sumen lo que hay en la población. Primero por sexo, después por edad.
- Al corregir la edad se desarma un poco el sexo.
- Se vuelve a corregir, y cada vez se desarma menos.
- Se para cuando los dos coinciden.
falta | Decir que se necesita saber cuántas mujeres jóvenes hay. Alcanza con los totales de cada variable por separado.
:::
