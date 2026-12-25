---
en: random-effects model
simbolos: ["τ²", "w_i*", "C"]
alias: [modelo de efectos aleatorios, DerSimonian-Laird, DerSimonian y Laird, estimar tau cuadrado, pesos de efectos aleatorios, REML en metaanálisis, efecto fijo o aleatorio]
preguntas: ["¿Efecto fijo o efectos aleatorios?", "¿Por qué los estudios chicos pesan más con efectos aleatorios?"]
respuesta: "Si el efecto cambia de un lugar a otro, a cada estudio se le suma esa variación. Los pesos se emparejan y el intervalo se ensancha."
formula: |
  $$w_i^*=\frac{1}{\n{1}{v_i}+\n{2}{\tau^2}}$$
  1 abajo | la duda de cada estudio
  2 abajo | lo que cambia el efecto entre lugares
  lee | el peso de cada estudio es uno entre su varianza más tau cuadrado.
figura: pesos-aleatorios
apuesta:
  p: "Un estudio enorme y nueve chicos. El efecto varía mucho entre lugares. ¿Cuánto debería pesar el enorme?"
  o: ["Casi lo mismo que cada uno de los chicos", "Casi todo", "Nada"]
  x: "Cada estudio informa sobre un lugar. Tener millones de personas en uno no dice cómo es en los demás."
confunde:
  - [heterogeneidad, "Allí se interpreta cuánto cambia el efecto. Aquí se ve cómo se calcula y qué hace con los pesos."]
  - [multinivel, "Es el mismo modelo: estudios en vez de escuelas. La diferencia es que aquí solo se tiene el resumen de cada uno."]
---
## Notación
Tres evaluaciones inventadas del mismo programa.

| Estudio | Efecto | Error estándar | $w_i$ |
|:--|--:|--:|--:|
| 1 | 2 | 1 | 1 |
| 2 | 6 | 1 | 1 |
| 3 | 10 | 2 | 0.25 |

- $\theta_i$ | **El efecto verdadero en el lugar $i$.** Cambia de uno a otro. |
- $\mu$ | **El promedio de esos efectos.** |
- $\tau^2$ | **La varianza de los efectos verdaderos.** | $10.5$
- $w_i^*$ | **El peso con efectos aleatorios.** | $0.087$, $0.087$ y $0.069$
- $C$ | **Un número que sale de los pesos:** $W-\sum w_i^2/W$. | $1.33$

### Símbolos de fichas anteriores
- $k$ | **Cuántos estudios hay.** | $3$
- $y_i,\;v_i$ | **El efecto estimado y su varianza.** | $2$ y $1$
- $w_i,\;W$ | **El peso de efecto común, $1/v_i$, y la suma.** | $W=2.25$
- $Q$ | **El desacuerdo entre los estudios.** | $16$

## Definición y supuestos
:::anota
$$y_i=\mu+\n{1}{(\theta_i-\mu)}+\n{2}{\varepsilon_i}$$
1 arriba | el lugar: varianza $\tau^2$
2 abajo | la muestra: varianza $v_i$
:::

1. **Los lugares estudiados son una muestra** de los que interesan.
1. Los efectos verdaderos varían alrededor de $\mu$ con varianza $\tau^2$.
1. Esa variación no tiene relación con el tamaño del estudio.

**La elección no se hace mirando si Q es significativo.** Se hace por la pregunta. Si se quiere hablar de otros lugares, hacen falta efectos aleatorios.

## Teorema
### a. Los mejores pesos
El promedio más preciso de los $y_i$ usa $w_i^*=1/(v_i+\tau^2)$.
### b. Cómo se estima la variación
:::anota
$$E(Q)=\n{1}{(k-1)}+\n{2}{\tau^2\,C}$$
1 arriba | solo por azar
2 abajo | por diferencias reales
:::
Por eso $\hat\tau^2=(Q-(k-1))/C$, y 0 si sale negativo.
### c. Los pesos se emparejan
Cuando $\tau^2$ crece, la parte de cada estudio se acerca a $1/k$.

## Demostración
**El plan.** Lo primero sale de la ficha de metaanálisis, cambiando la varianza. Para lo segundo se escribe $Q$ como una suma de cuadrados menos el cuadrado del promedio, y se toma la esperanza de cada parte.

### 1. Una varianza más grande
Alrededor de $\mu$, cada $y_i$ varía por dos razones que no están relacionadas: el lugar y la muestra. Su varianza es $v_i+\tau^2$. El promedio más preciso pesa con uno entre la varianza. **Queda probado (a).**
:::usa metaanalisis
Entre todos los promedios con pesos, el de menor varianza usa $1/\text{varianza}$.
:::
:::cuenta Los tres estudios
$1/11.5=0.087$, dos veces, y $1/14.5=0.069$. El tercero pasa de 11 % del peso a 28 %.
:::
### 2. Desacuerdo esperado
Midiendo desde $\mu$, $Q=\sum w_iy_i^2-W\bar y^2$, con $\bar y$ el promedio de efecto común. La esperanza del primer término es
$$\sum w_i(v_i+\tau^2)=k+\tau^2W$$
La varianza de $\bar y$ es $\sum w_i^2(v_i+\tau^2)/W^2=1/W+\tau^2\sum w_i^2/W^2$. Al multiplicar por $W$ y restar:
:::anota
$$E(Q)=k+\tau^2W-1-\tau^2\frac{\n{1}{\sum w_i^2}}{W}$$
1 arriba | de los pesos
:::
Se agrupa lo que lleva $\tau^2$. **Queda probado (b).**
:::cuenta Con los tres estudios
El promedio común es $10.5/2.25=4.67$ y $Q=16$. $C=2.25-2.0625/2.25=1.333$. Entonces $\hat\tau^2=(16-2)/1.333=10.5$.
:::
### 3. Con mucha variación
La parte del estudio $i$ es $w_i^*/\sum w_j^*$. Se multiplica arriba y abajo por $\tau^2$: cada término es $\tau^2/(v_i+\tau^2)$, que se acerca a 1 cuando $\tau^2$ crece. Queda $1/k$. **Queda probado (c).**

## Un ejemplo resuelto
| | Efecto común | Efectos aleatorios |
|:--|--:|--:|
| Peso del estudio 1 | 44 % | 36 % |
| Peso del estudio 2 | 44 % | 36 % |
| Peso del estudio 3 | 11 % | 28 % |
| Promedio | 4.67 | 5.70 |
| Error estándar | 0.67 | 2.03 |

:::anota
$$\frac{1}{\sqrt{\n{1}{0.243}}}=2.03$$
1 abajo | la suma de los pesos nuevos
:::

**El promedio cambió y el error se triplicó.** Con efecto común, el intervalo iría de 3.4 a 6.0. Con efectos aleatorios va de 1.7 a 9.7.

**Con tres estudios, ni ese alcanza.** La variación entre lugares se estimó con tres datos. Usar la tabla $t$ con dos grados de libertad da de −3.0 a 14.4, que es más honesto.

## Problemas
### Variación entre lugares
En un metaanálisis de seis estudios, $Q=15$ y $C=20$. ¿Cuánto vale $\hat\tau^2$?
:::respuesta 0.5 0.005
Correcto.
:::
:::si 0.75
Falta quitar el desacuerdo que habría solo por azar, que es 5.
:::
:::pista
$(Q-(k-1))/C$.
:::
:::solución
$(15-5)/20=0.5$. La desviación entre lugares es $\sqrt{0.5}=0.71$, en las unidades del efecto.
:::
### Peso de un estudio preciso
Dos estudios tienen errores estándar de 1 y 3. La varianza entre lugares es 16. ¿Qué porcentaje pesa el primero con efectos aleatorios?
:::respuesta 59.5 0.2 %
Correcto.
:::
:::si 90
Ese es el peso con efecto común.
:::
:::pista
Las varianzas son $1+16$ y $9+16$.
:::
:::solución
$(1/17)/(1/17+1/25)=25/42=59.5$ %. La ventaja del estudio preciso casi se borra.
:::
### Error del promedio
Ocho estudios tienen la misma varianza, 2, y la varianza entre lugares es 6. ¿Cuál es el error estándar del promedio?
:::respuesta 1 0.005
Correcto.
:::
:::si 0.5
Eso supone que el efecto es igual en los ocho lugares.
:::
:::pista
Cada uno varía $2+6$ alrededor del promedio.
:::
:::solución
$\sqrt{8/8}=1$. Con estudios infinitamente grandes sería $\sqrt{6/8}=0.87$: para bajar de ahí hacen falta más lugares, no más personas.
:::
### Elección del modelo
Un ministerio quiere saber qué esperar de un programa en regiones donde todavía no se aplica. Hay nueve evaluaciones y $Q$ no es significativo. ¿Qué modelo conviene?
:::opciones
- Efectos aleatorios, porque la pregunta es sobre otros lugares :: Correcto. Con nueve estudios, que $Q$ no sea significativo no prueba que el efecto sea igual.
- Efecto común, porque $Q$ no fue significativo :: Esa prueba detecta poco con pocos estudios.
- Ninguno, hay que evaluar en cada región :: Sería lo mejor y casi nunca se puede. Mientras tanto, nueve estudios informan.
:::
:::pista
¿De qué lugares se quiere hablar?
:::
:::solución
Si no hubiera variación, los dos modelos darían casi lo mismo. Con efectos aleatorios se pierde poco si uno se equivoca.
:::
### Error de los dos modelos
Demuestra que el error estándar con efectos aleatorios nunca es menor que el de efecto común.
:::pista
Compara cada $w_i^*$ con $w_i$.
:::
:::solución
Los errores son $1/\sqrt{\sum w_i^*}$ y $1/\sqrt{\sum w_i}$. Como $\tau^2\ge0$, se tiene $v_i+\tau^2\ge v_i$ y entonces $w_i^*\le w_i$ en cada estudio. La suma de los pesos aleatorios es menor o igual, y uno entre su raíz es mayor o igual. Solo son iguales si $\tau^2=0$.
:::

## Cuándo no vale
- **Con menos de cinco estudios,** la variación entre lugares se estima muy mal. Un $\hat\tau^2=0$ puede ser mala suerte.
- **Da más peso a los estudios chicos.** Si los chicos están inflados porque solo se publicaron los que salieron bien, el promedio empeora.
- **Hay varias maneras de estimar $\tau^2$.** Esta es la más fácil de seguir a mano. Los programas actuales usan otra por defecto, REML, y pueden dar algo distinto.
- **El promedio no describe a ningún lugar.** Se informa con el intervalo de predicción.

## En R
```r
library(metafor)
y <- c(2, 6, 10); v <- c(1, 1, 4)
fijo <- rma(y, v, method = "FE"); azar <- rma(y, v, method = "DL")
c(fijo$b, fijo$se); c(azar$b, azar$se, azar$tau2)      # 4.67 y 0.67; 5.70, 2.03 y 10.5
round(weights(azar))                                   # 36, 36 y 28
azar$b + c(-1, 1) * qt(.975, 2) * azar$se              # -3.0 a 14.4
```

## Para el informe
"El efecto promedio es 5.7 puntos y cambia mucho entre lugares (desviación de 3.2 puntos). Con tres estudios no se puede asegurar que sea distinto de cero."

## Dónde leerlo
El <a href="https://www.cochrane.org/authors/handbooks-and-manuals/handbook/current/chapter-10" target="_blank" rel="noreferrer">capítulo 10 del manual Cochrane</a> compara los dos modelos y dice cuándo ajustar el intervalo si hay pocos estudios. En inglés.

## Explícalo sin mirar
1. Por qué un estudio enorme no debe dominar si el efecto cambia entre lugares.
1. De dónde sale la estimación de la variación entre lugares.
1. Por qué no se elige el modelo mirando si Q es significativo.
:::modelo Por qué un estudio enorme no debe dominar si el efecto cambia entre lugares.
Un estudio enorme mide muy bien el efecto en su lugar. Pero la pregunta es por el promedio de muchos lugares, y para eso es un solo dato. Al sumar la variación entre lugares a la varianza de cada estudio, los errores propios importan menos y todos terminan pesando parecido.
- Mide muy bien un solo lugar.
- El promedio es sobre muchos lugares.
- La variación entre lugares se suma en todos.
falta | Que si el efecto fuera igual en todos, sí debería dominar.
:::
