---
en: log-ratio, subcompositional coherence
simbolos: []
alias: [log-ratio, logaritmo de la razón, log razón, coherencia subcomposicional, cociente entre partes, transformación logcociente, alr, clr, ilr]
preguntas: ["¿Cómo comparo dos partes sin que importe el total?", "Una encuesta tiene un rubro que la otra no preguntó. ¿Qué puedo comparar?"]
respuesta: "Cuántas veces es una parte de la otra no depende del total ni de los rubros que falten. Con el logaritmo, subir y bajar pesan igual."
formula: |
  $$\ln\frac{\n{1}{p_A}}{\n{2}{p_B}}$$
  1 arriba | una parte
  2 abajo | la otra parte
  lee | el logaritmo de cuántas veces es una parte de la otra.
figura: razon-partes
apuesta:
  p: "Una encuesta no preguntó por transporte. La comida pasó de 50 % a 62.5 % del gasto. ¿Qué no cambió?"
  o: ["Cuántas veces más se gasta en comida que en vivienda", "La diferencia en puntos entre comida y vivienda", "Todo cambió"]
  x: "Al quitar un rubro, los otros se dividen entre un total menor. Todos crecen en la misma proporción."
confunde:
  - [momios-riesgo, "Con dos partes, la razón entre ellas son los momios. Aquí hay tres o más partes."]
  - [log, "Allí el logaritmo se toma de una cantidad en soles. Aquí, de una razón entre dos partes."]
---
## Notación
Un hogar inventado gasta S/ 500 en comida, S/ 300 en vivienda y S/ 200 en transporte.

- $x_A,\;x_B$ | **Las cantidades** de dos rubros. | $500$ y $300$
- $T$ | **El total.** | $1000$
- $p_A,\;p_B$ | **Las partes:** cada cantidad entre el total. | $0.5$ y $0.3$
- $L$ | **Logaritmo de la razón** entre las dos. | $\ln(0.5/0.3)=0.51$

### Símbolos de fichas anteriores
- $\ln$ | **Logaritmo natural.** |
- $V,\;\operatorname{Cov}$ | **Varianza y covarianza.** |

## Definición y supuestos
$$L=\ln\frac{p_A}{p_B}$$

Vale 0 si las dos partes son iguales. Es positivo si $A$ es mayor.

1. Las dos partes son mayores que cero.
1. Interesa una comparación entre partes, no cuánto se gasta.

## Teorema
### a. No depende del total
:::anota
$$\frac{p_A}{p_B}=\n{1}{\frac{x_A}{x_B}}$$
1 abajo | la misma, en soles o en porcentaje
:::
### b. No depende de los otros rubros
Si se quita un rubro y se vuelve a calcular el porcentaje, la razón es la misma.
### c. Subir y bajar pesan igual
$\ln(p_A/p_B)=-\ln(p_B/p_A)$.
### d. Cuánto varía entre hogares
:::anota
$$V(L)=\n{1}{V(\ln x_A)}+V(\ln x_B)-\n{2}{2\operatorname{Cov}(\ln x_A,\ln x_B)}$$
1 abajo | se calcula con los soles
2 abajo | grande si suben juntos
:::

## Demostración
**El plan.** El total divide a las dos partes. En una razón se cancela, y por eso nada de lo que cambie el total puede cambiarla.

### 1. El total se cancela
$$\frac{p_A}{p_B}=\frac{x_A/T}{x_B/T}=\frac{x_A}{x_B}$$
**Queda probado (a).** Quitar un rubro solo cambia $T$ por un total menor, que también se cancela. **Queda probado (b).**
:::cuenta Sin transporte
El total baja a 800. Comida: $500/800=62.5\,\%$. Vivienda: $300/800=37.5\,\%$. La razón es $62.5/37.5=1.67$, igual que $50/30$. La diferencia pasó de 20 a 25 puntos.
:::
### 2. Subir y bajar
El logaritmo de una división es una resta: $\ln(p_A/p_B)=\ln p_A-\ln p_B$. Al cambiar el orden, cambia el signo. **Queda probado (c).**
:::usa logaritmos
El logaritmo convierte una división en una resta.
:::
:::cuenta El doble y la mitad
$\ln2=0.69$ y $\ln0.5=-0.69$. Sin logaritmo, 2 está a 1 de la igualdad y 0.5, a 0.5.
:::
### 3. La varianza
Por (a), $L=\ln x_A-\ln x_B$: una resta de dos cantidades que varían.
:::usa var-combinacion
La varianza de una resta es la suma de las varianzas menos dos veces la covarianza.
:::
**Queda probado (d).** Si $V(L)$ es casi cero, las dos partes guardan siempre la misma proporción.
:::cuenta Comida y vivienda en una encuesta
Con varianzas de los logaritmos de 0.10 y 0.12 y covarianza de 0.08, $V(L)=0.22-0.16=0.06$.
:::

## Un ejemplo resuelto
Se compara el gasto en dos países. La encuesta del país 2 no preguntó por transporte.

| | País 1 | País 2 |
|:--|--:|--:|
| Comida | 50 % | 60 % |
| Vivienda | 30 % | 40 % |
| Transporte | 20 % | No se preguntó |
| **Comida entre vivienda** | **1.67** | **1.5** |

A primera vista, en el país 2 se gasta más en comida. **Entre comida y vivienda, es en el país 1 donde la comida pesa más.** Es lo único que las dos encuestas permiten comparar.

Con muchas partes se usan varias razones a la vez. Los programas las llaman alr, clr e ilr, y cambian en qué parte se pone abajo: una fija, el promedio de todas o grupos de partes.

## Problemas
### Parte sin un rubro
Los rubros A, B y C son 40, 10 y 50 %. Se quita C y se recalcula. ¿Qué porcentaje es A?
:::respuesta 80 0.001 %
Correcto. La razón de 4 a 1 se mantiene.
:::
:::si 90
Sumaste a A todo lo que tenía C. Se reparte en proporción.
:::
:::pista
$40/(40+10)$.
:::
:::solución
$40/50=80\,\%$.
:::
### Logaritmo de la razón
Una parte es 40 % y otra, 10 %. ¿Cuánto es el logaritmo natural de su razón?
:::respuesta 1.386 0.002
Correcto.
:::
:::si 4
Es la razón. Falta el logaritmo.
:::
:::pista
$\ln4$.
:::
:::solución
$\ln(0.4/0.1)=\ln4=1.386$.
:::
### Variación de la razón
Los logaritmos de dos gastos tienen varianzas de 0.04 y 0.09, y covarianza de 0.02. ¿Cuánto varía el logaritmo de su razón?
:::respuesta 0.09 0.0005
Correcto.
:::
:::si 0.13
Falta restar dos veces la covarianza.
:::
:::pista
$0.04+0.09-2\cdot0.02$.
:::
:::solución
$0.13-0.04=0.09$.
:::
### Dos encuestas con distinto rubro
La encuesta A tiene el rubro "otros" y la B no. Se quiere comparar cuánto pesa la educación. ¿Qué se puede hacer?
:::opciones
- Comparar cuántas veces es la educación de otro rubro que esté en las dos :: Correcto. Esa razón no depende de "otros".
- Comparar los porcentajes tal como salen :: En B todos los porcentajes son mayores porque el total es menor.
- Sumar a B el "otros" de A :: Sería inventar un dato de otra población.
:::
:::pista
¿Qué cambia cuando falta un rubro: el numerador o el total?
:::
:::solución
También se puede quitar "otros" de A y recalcular. Da las mismas razones.
:::
### Peso de varias razones
Demuestra que $\ln p_A+\ln p_B-2\ln p_C$ tampoco depende del total.
:::pista
Reemplaza cada $p$ por $x/T$ y mira cuántas veces aparece $\ln T$.
:::
:::solución
$\ln p=\ln x-\ln T$. Al reemplazar, $\ln T$ aparece con $-1-1+2=0$. Queda $\ln x_A+\ln x_B-2\ln x_C$. Cualquier combinación de logaritmos cuyos pesos sumen cero se libra del total.
:::

## Cuándo no vale
- **Hay partes en cero.** El logaritmo no existe. Hay que decidir qué significa ese cero: [[cero-partes]].
- **Interesa cuánto cambió el gasto.** Una razón no lo dice. Las dos partes pueden bajar a la mitad y seguir igual: [[parte-cantidad]].
- **Las partes son muy chicas.** Pasar de 0.1 a 0.2 % es "el doble" y puede ser una sola compra.

## En R
```r
gasto <- c(comida = 500, vivienda = 300, transporte = 200)
p <- gasto / sum(gasto); q <- gasto[1:2] / sum(gasto[1:2])
round(q, 3)                                                    # 0.625 y 0.375
round(unname(c(p[1] / p[2], q[1] / q[2], log(p[1] / p[2]))), 2)   # 1.67, 1.67 y 0.51
```

## Para el informe
"Las dos encuestas no preguntan por los mismos rubros. Por eso se compara cuántas veces se gasta en comida lo que se gasta en vivienda: 1.67 y 1.5."

## Dónde leerlo
Los <a href="https://compositionaldata.com/material/others/Lecture_notes_11.pdf" target="_blank" rel="noreferrer">apuntes de Pawlowsky-Glahn y otros</a> explican por qué solo las razones guardan la información de las partes. En inglés.

## Explícalo sin mirar
1. Qué pasa con los porcentajes al quitar un rubro.
1. Por qué la razón no cambia.
1. Para qué se toma el logaritmo.
:::modelo Por qué la razón no cambia.
Cada parte es una cantidad dividida entre el total. Si se quita un rubro, el total es menor y las dos partes que quedan crecen, pero crecen en la misma proporción porque las dos se dividen entre el mismo número. Al dividir una entre la otra, ese número se cancela. Da lo mismo que dividir los soles.
- Las dos se dividen entre el mismo total.
- Al dividir una entre la otra, el total desaparece.
- La diferencia en puntos sí cambia.
falta | Que para usarla las dos partes deben ser mayores que cero.
:::
