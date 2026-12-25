---
en: post hoc comparisons, Holm and Tukey
simbolos: ["p_{(k)}", "m_0", "q"]
alias: [comparaciones post hoc, post hoc, prueba de Tukey, Tukey HSD, método de Holm, Holm-Bonferroni, prueba de Dunnett, comparar grupos de a dos, comparaciones por pares, Scheffé]
preguntas: ["El análisis de varianza salió significativo. ¿Qué grupos son distintos?", "¿Uso Tukey, Bonferroni o Holm?"]
respuesta: "Con cuatro grupos hay seis parejas, y alguna sale distinta por azar. Holm, Tukey y Dunnett piden más a cada una para que el conjunto siga siendo confiable."
formula: |
  $$p_{(k)}\le\frac{\n{1}{\alpha}}{\n{2}{m-k+1}}$$
  1 arriba | 0.05 para todas juntas
  2 abajo | las que faltan revisar
  lee | el valor p del puesto k, contra alfa entre las que quedan.
figura: comparar-grupos
calculadora: comparar-grupos
apuesta:
  p: "Se comparan cuatro grupos de a dos, seis parejas. ¿Hay un método que nunca encuentra menos que Bonferroni y cuida igual?"
  o: ["Sí", "No, encontrar más siempre cuesta más falsas alarmas", "Solo con grupos iguales"]
  x: "Holm empieza con el corte de Bonferroni y lo afloja cada vez que encuentra algo."
confunde:
  - [muchas, "Esa ficha explica por qué probar mucho produce falsas alarmas, y la corrección que acepta algunas. Aquí se cuida de que no haya ninguna."]
  - [anova, "**\"Hay que hacer primero el análisis de varianza.\"** Holm, Tukey y Dunnett ya cuidan al conjunto por sí solos. El análisis de varianza responde otra pregunta: si hay alguna diferencia."]
---
## Notación
Se comparan cuatro métodos de capacitación de a dos: seis parejas. Son valores p inventados, ya ordenados.

| Puesto $k$ | 1 | 2 | 3 | 4 | 5 | 6 |
|:--|--:|--:|--:|--:|--:|--:|
| Valor p | 0.004 | 0.009 | 0.012 | 0.030 | 0.20 | 0.60 |

- $m$ | **Las comparaciones.** | $6$
- $p_{(k)}$ | **El valor p que ocupa el puesto $k$,** de menor a mayor. | $p_{(1)}=0.004$
- $m_0$ | **Las comparaciones donde de verdad no hay diferencia.** No se conoce. |
- $q$ | **El corte de Tukey** para la distancia entre el mayor y el menor promedio. | $3.70$

### Símbolos de fichas anteriores
- $\alpha$ | **La probabilidad de falsa alarma que se acepta,** aquí para todo el conjunto. | $0.05$
- $s$ | **La desviación dentro de los grupos.** | $10$
- $n$ | **Las personas de cada grupo.** | $25$

## Definición y supuestos
**Holm** revisa los valores p en orden. Compara el menor con $\alpha/m$, el que sigue con $\alpha/(m-1)$, y así. Se detiene en el primero que no pasa, y ese y todos los que siguen quedan sin declarar.

Se supone que cada valor p, por separado, es correcto. **No hace falta que las comparaciones sean independientes,** y en las parejas no lo son: comparten grupos.

## Teorema
### a. Nunca encuentra menos que Bonferroni
Todo lo que declara Bonferroni también lo declara Holm.
### b. Cuida al conjunto
La probabilidad de que haya al menos una falsa alarma es $\alpha$ o menos.

## Demostración
**El plan.** Se mira la primera falsa alarma que podría cometer Holm. Cuando llega ahí, su corte todavía es bastante exigente.

### 1. Contra Bonferroni
Bonferroni declara los valores p de $\alpha/m$ o menos. Todos los cortes de Holm son $\alpha/m$ o mayores, porque dividen entre $m$ o menos. Los que pasan el corte de Bonferroni son los menores de la lista, así que Holm llega a ellos sin detenerse y los declara. **Queda probado (a).**
:::cuenta Las seis parejas
Los cortes son 0.0083, 0.0100, 0.0125, 0.0167, 0.025 y 0.05. Bonferroni usa 0.0083 en todas.
:::
### 2. La primera falsa alarma
Supón que Holm declara alguna comparación donde no hay diferencia, y que la primera está en el puesto $k$. Antes hubo $k-1$, todas con diferencia real. Las comparaciones con diferencia real son $m-m_0$, así que $k-1\le m-m_0$. Entonces quedan por revisar
:::anota
$$m-k+1\;\ge\;\n{1}{m_0}$$
1 arriba | las que no tienen diferencia
:::
y su corte, $\alpha/(m-k+1)$, es $\alpha/m_0$ o menor.
:::cuenta Con cuatro sin diferencia
Si $m_0=4$, la primera falsa alarma ocurre a más tardar en el puesto 3. Su corte es 0.0125, que es $0.05/4$.
:::
### 3. Sumar las que podrían fallar
Para que haya una falsa alarma, alguna de las $m_0$ tiene que dar un valor p de $\alpha/m_0$ o menos. Cada una lo hace con probabilidad $\alpha/m_0$ como mucho. La probabilidad de que alguna lo haga no pasa de la suma: $m_0\cdot\alpha/m_0=\alpha$. **Queda probado (b).**
:::usa muchas
La probabilidad de que pase alguna cosa no supera la suma de las probabilidades de cada una.
:::

## Un ejemplo resuelto
| Puesto | Valor p | Corte de Holm | ¿Pasa? |
|--:|--:|--:|:--|
| 1 | 0.004 | 0.0083 | Sí |
| 2 | 0.009 | 0.0100 | Sí |
| 3 | 0.012 | 0.0125 | Sí |
| 4 | 0.030 | 0.0167 | No, y se detiene |

:::anota
$$\n{1}{\text{Bonferroni: }1}\qquad\n{2}{\text{Holm: }3}\qquad\n{3}{\text{sin corregir: }4}$$
1 arriba | solo el primero baja de 0.0083
2 abajo | con la misma garantía
3 arriba | sin ninguna garantía
:::

**Tukey** está hecho para comparar todos los promedios entre sí. Con cuatro grupos de 25 y desviación de 10, pide una diferencia de $3.70\cdot10/\sqrt{25}=7.4$ puntos. Una sola comparación pediría 5.6, y Bonferroni 7.6.

| Si se quiere | Conviene |
|:--|:--|
| Todas las parejas de promedios, con sus intervalos | Tukey |
| Varios programas contra un mismo grupo de control | Dunnett |
| Cualquier lista de valores p | Holm |
| Unas pocas comparaciones decididas antes | Holm, solo sobre esas |
| Cientos de cruces para explorar | Benjamini-Hochberg: [[muchas]] |

**Comparar menos también es una corrección.** Si solo interesan tres parejas, se eligen antes y se corrige por tres.

## Problemas
### Cuántas parejas
Se comparan de a dos los promedios de cinco regiones. ¿Cuántas comparaciones son?
:::respuesta 10 0
Correcto.
:::
:::si 20
Contaste cada pareja dos veces, A con B y B con A.
:::
:::si 5
Esos son los grupos. Cada uno hace pareja con los otros cuatro.
:::
:::pista
$5\cdot4/2$.
:::
:::solución
Son 10. Con diez grupos ya serían 45.
:::
### Corte del segundo
Hay 10 comparaciones y la primera pasó. ¿Contra qué número compara Holm la segunda, con 5 %?
:::respuesta 0.00556 0.00005
Correcto.
:::
:::si 0.005
Ese es el corte de la primera, y el de Bonferroni para todas.
:::
:::si 0.01
Ese es el segundo corte de Benjamini-Hochberg, que acepta algunas falsas alarmas.
:::
:::pista
Quedan nueve por revisar.
:::
:::solución
$0.05/9=0.0056$.
:::
### Uno pasa después del corte
Los valores p son 0.010, 0.030 y 0.040. Holm compara con 0.0167, 0.025 y 0.05. ¿Cuántos declara?
:::opciones
- Uno :: Correcto. Se detiene en el segundo, y el tercero ya no se mira.
- Dos, el primero y el tercero :: El tercero cumple su corte, pero Holm se detuvo antes.
- Tres :: El segundo no cumple: 0.030 es mayor que 0.025.
:::
:::pista
Holm va en orden y para en el primero que falla.
:::
:::solución
Detenerse es lo que mantiene la garantía. Se declara solo la comparación con 0.010.
:::
### Todas sin diferencia
Demuestra que si no hay ninguna diferencia real, la probabilidad de alguna falsa alarma con Holm es la misma que con Bonferroni.
:::pista
¿Qué tiene que pasar para que Holm declare algo?
:::
:::solución
Holm declara algo solo si $p_{(1)}\le\alpha/m$. Bonferroni, también: si alguno baja de $\alpha/m$, el menor baja. Los dos cometen una falsa alarma en los mismos casos. La ventaja de Holm aparece cuando sí hay algo que encontrar.
:::

## Cuándo no vale
- **Si los grupos varían distinto,** Tukey falla igual que el análisis de varianza. Se usa Games-Howell, o Holm sobre comparaciones de Welch.
- **Si las parejas se eligieron mirando los promedios,** la mayor contra la menor, hay que contar todas las posibles, no solo esa.
- **Dos grupos que no se diferencian no son iguales.** A puede no distinguirse de B, ni B de C, y A sí de C.
- **Un intervalo por grupo no reemplaza la comparación:** [[intervalos-cruzados]].

## En R
```r
p <- c(0.004, 0.009, 0.012, 0.030, 0.20, 0.60)
p.adjust(p, "holm")             # 0.024 0.045 0.048 0.090 0.400 0.600
p.adjust(p, "bonferroni")       # 0.024 0.054 0.072 0.180 1 1
qtukey(0.95, 4, 96) * 10 / sqrt(25)            # 7.4 puntos
# TukeyHSD(aov(y ~ grupo)); pairwise.t.test(y, grupo, pool.sd = FALSE)
```

## Para el informe
"Las seis parejas de métodos se compararon con la corrección de Holm. Tres diferencias se mantienen con un nivel conjunto de 5 %."

## Dónde leerlo
McHugh compara <a href="https://www.biochemia-medica.com/en/journal/21/3/10.11613/BM.2011.029" target="_blank" rel="noreferrer">Tukey, Dunnett, Scheffé y Bonferroni</a> y dice para qué sirve cada una. <a href="https://en.wikipedia.org/wiki/Holm%E2%80%93Bonferroni_method" target="_blank" rel="noreferrer">Wikipedia</a> desarrolla Holm. En inglés.

## Explícalo sin mirar
1. Por qué no basta con mirar los valores p menores que 0.05.
1. Cómo avanza Holm y cuándo se detiene.
1. Cuándo se usa Dunnett en lugar de Tukey.
:::modelo Cómo avanza Holm y cuándo se detiene.
Ordena los valores p de menor a mayor. Al primero le pide lo mismo que Bonferroni: 0.05 entre todas las comparaciones. Cada vez que uno pasa, queda una menos por revisar, y el siguiente corte es un poco más amplio. En el primero que no pasa se detiene, y ya no declara ninguno de los que siguen.
- Va del menor al mayor.
- Divide entre las que faltan revisar.
- Se detiene en el primero que falla.
falta | Decir que sigue mirando y rescata alguno posterior.
:::
