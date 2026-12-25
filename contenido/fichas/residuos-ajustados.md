---
en: adjusted standardized residuals
simbolos: ["r_ij", "O_ij", "E_ij"]
alias: [residuos ajustados, adjusted residuals, residuos estandarizados de una tabla, qué casilla se diferencia, post hoc de chi cuadrado, residuos corregidos de SPSS]
preguntas: ["El chi cuadrado salió significativo. ¿Dónde está la diferencia?", "¿Qué casilla de la tabla es la distinta?"]
respuesta: "El chi cuadrado dice que hay alguna relación, y no dónde. El residuo ajustado de cada casilla dice cuántos errores estándar se aleja de lo esperado."
formula: |
  $$r=\frac{\n{1}{120}-\n{2}{100}}{\n{3}{5}}=4$$
  1 arriba | lo que se contó
  2 abajo | lo que se esperaba
  3 abajo | su error estándar
  lee | ciento veinte menos cien, entre cinco: cuatro.
figura: residuos-ajustados
calculadora: residuos-ajustados
apuesta:
  p: "Una tabla de 3 por 3 dio un chi cuadrado significativo. Una casilla tiene un residuo ajustado de 2.1. ¿Es una diferencia clara?"
  o: ["No tanto: hay nueve casillas", "Sí, pasa de 1.96", "No se puede saber"]
  x: "Se miran nueve casillas a la vez. El corte que las cuida a todas es 2.77."
confunde:
  - [ji, "Chi cuadrado junta toda la tabla en un número. Los residuos ajustados la abren otra vez, casilla por casilla."]
  - [residuos, "Esos son lo que le falta a una recta para llegar a cada punto. Estos, lo que le sobra o falta a un conteo."]
---
## Notación
400 personas dicen por dónde prefieren pagar sus tributos. Son datos inventados.

| | Teléfono | Oficina | Internet | Total |
|:--|--:|--:|--:|--:|
| Costa | 120 | 50 | 30 | 200 |
| Sierra | 40 | 30 | 30 | 100 |
| Selva | 40 | 40 | 20 | 100 |
| Total | 200 | 120 | 80 | 400 |

- $O_{ij}$ | **Lo contado en la fila $i$ y la columna $j$.** | $120$
- $E_{ij}$ | **Lo esperado si no hubiera relación.** | $100$
- $R_i,\;C_j$ | **El total de la fila y el de la columna.** | $200$ y $200$
- $r_{ij}$ | **El residuo ajustado de la casilla.** | $4$
- $\hat p_1,\;\hat p_2$ | **El porcentaje de la columna** en la fila y en las demás filas juntas. | $60\,\%$ y $40\,\%$
- $\hat p$ | **El porcentaje de la columna en toda la tabla.** | $50\,\%$
- $k$ | **Las casillas que se miran.** | $9$

### Símbolos de fichas anteriores
- $N$ | **El total de la tabla.** | $400$
- $\chi^2$ | **La suma de las distancias de toda la tabla.** | $20.5$
- $z$ | **Una diferencia, en errores estándar.** |
- $V(\,)$ | **La varianza.** |
- $\alpha$ | **La probabilidad de falsa alarma que se acepta.** | $0.05$

## Definición y supuestos
Cada diferencia $O-E$ se divide entre su propio error estándar:
:::anota
$$r_{ij}=\frac{O_{ij}-E_{ij}}{\sqrt{E_{ij}\,\n{1}{(1-R_i/N)}\,\n{2}{(1-C_j/N)}}}$$
1 arriba | lo que queda fuera de la fila
2 abajo | lo que queda fuera de la columna
:::
Se supone que:
1. Las personas son independientes.
1. Lo esperado en cada casilla es 5 o más.

## Teorema
### a. Es una comparación de dos porcentajes
$r_{ij}$ es la $z$ que compara el porcentaje de la columna $j$ en la fila $i$ con el de todas las demás filas juntas.
### b. En una tabla de 2 por 2
Los cuatro residuos tienen el mismo tamaño, y $r^2=\chi^2$.
### c. Cuántas casillas se miran
Con $k$ casillas, usar el corte de $\alpha/k$ deja la probabilidad de alguna falsa alarma en $\alpha$ o menos.

## Demostración
**El plan.** Se toma una casilla y se junta todo lo demás. Queda una tabla de 2 por 2, que ya se sabe comparar.

### 1. Juntar lo demás
Sea $\hat p_1=O/R$ el porcentaje en la fila, y $\hat p_2$ el de las demás, que son $R'=N-R$ personas. Lo esperado es $E=R\hat p$, con $\hat p=C/N$ el porcentaje de todos. Como $\hat p$ es el promedio de los dos con pesos $R$ y $R'$,
:::anota
$$O-E=R(\hat p_1-\hat p)=\n{1}{\frac{RR'}{N}}(\hat p_1-\hat p_2)$$
1 abajo | un número fijo por la diferencia
:::
Si no hay relación, la varianza de $\hat p_1-\hat p_2$ es $\hat p(1-\hat p)N/(RR')$. Entonces
$$V(O-E)=\frac{R^2R'^2}{N^2}\cdot\hat p(1-\hat p)\frac{N}{RR'}=R\hat p\cdot\frac{R'}{N}(1-\hat p)$$
Es lo que está dentro de la raíz, porque $R\hat p=E$. **Queda probado (a).**
:::usa dos-proporciones
Con la proporción conjunta, el error de una diferencia de porcentajes usa $1/R+1/R'=N/(RR')$.
:::
:::cuenta Costa y teléfono
En la costa, $120/200=60\,\%$. En las demás, $80/200=40\,\%$. El error es $\sqrt{0.25/200+0.25/200}=0.05$. Y $0.20/0.05=4$, igual que $20/\sqrt{100\cdot0.5\cdot0.5}$.
:::
### 2. Dos por dos
En una tabla de 2 por 2 no hay nada que juntar. Los totales están fijos, así que lo que sobra en una casilla falta en la de al lado: las cuatro diferencias tienen el mismo tamaño. Cada $r$ es la misma comparación de dos porcentajes, salvo el signo, y su cuadrado es la $\chi^2$. **Queda probado (b).**
:::usa ji
Con un grado de libertad, la $\chi^2$ es el cuadrado de la $z$ que compara los dos porcentajes.
:::
### 3. Muchas casillas
La probabilidad de alguna falsa alarma no pasa de la suma de las probabilidades de cada una: $k\cdot\alpha/k=\alpha$. **Queda probado (c).**
:::cuenta Nueve casillas
$0.05/9=0.0056$ hacia los dos lados. El corte sube de 1.96 a 2.77.
:::

## Un ejemplo resuelto
La tabla da $\chi^2=20.5$, con 4 grados de libertad. El corte es 9.49, así que hay relación. ¿Dónde?

| | Teléfono | Oficina | Internet |
|:--|--:|--:|--:|
| Costa | **4.00** | −2.18 | −2.50 |
| Sierra | −2.31 | 0.00 | **2.89** |
| Selva | −2.31 | 2.52 | 0.00 |

Pasan de 2.77 dos casillas:
- **En la costa** se prefiere el teléfono más de lo esperado.
- **En la sierra,** internet.

:::anota
$$\frac{\n{1}{30-20}}{\n{2}{\sqrt{20\cdot0.75\cdot0.8}}}=2.89$$
1 arriba | diez personas más de lo esperado
2 abajo | su error estándar, 3.46
:::

**La trampa del residuo sin ajustar.** Algunos programas muestran $(O-E)/\sqrt E$. En costa y teléfono daría 2, la mitad. Siempre sale más chico, y parece que no hay nada. Conviene revisar cuál se pidió.

## Problemas
### Residuo de una casilla
En una tabla se esperaban 60 personas y se contaron 75. El error estándar de esa casilla es 6. ¿Cuánto vale su residuo ajustado?
:::respuesta 2.5 0.02
Correcto.
:::
:::si 15
Esa es la diferencia en personas. Falta dividir entre su error estándar.
:::
:::si 1.94
Dividiste entre $\sqrt{60}$, que es el residuo sin ajustar.
:::
:::pista
$(75-60)/6$.
:::
:::solución
$15/6=2.5$.
:::
### Error de una casilla
Una fila tiene 100 de 400 personas y una columna, 200 de 400. Se esperan 50 en la casilla. ¿Cuánto vale el error estándar de la diferencia?
:::respuesta 4.33 0.02
Correcto.
:::
:::si 7.07
Esa es $\sqrt{50}$. Faltan los dos factores que ajustan por los totales.
:::
:::si 18.75
Esa es la varianza. Falta la raíz.
:::
:::pista
$\sqrt{50\cdot0.75\cdot0.5}$.
:::
:::solución
$\sqrt{18.75}=4.33$ personas.
:::
### Significativo sin casillas
El chi cuadrado de una tabla de 5 por 4 es significativo y ningún residuo ajustado pasa del corte de Bonferroni. ¿Qué se escribe?
:::opciones
- Hay relación, repartida en varias casillas pequeñas :: Correcto. Las dos cuentas responden preguntas distintas y pueden no coincidir.
- El chi cuadrado se equivocó :: Junta muchas diferencias pequeñas. Eso es una fuerza y no un error.
- Se baja el corte hasta que alguna pase :: Se estaría buscando hasta encontrar.
:::
:::pista
¿Qué suma cada una?
:::
:::solución
Se muestra la tabla con sus porcentajes y se describe el patrón general, sin señalar una casilla.
:::
### Dos columnas
Demuestra que en una tabla con solo dos columnas, los dos residuos de una misma fila son iguales con signo contrario.
:::pista
¿Qué pasa con $O-E$ al pasar de una columna a la otra? ¿Y con $E(1-C/N)$?
:::
:::solución
La fila suma $R$ en lo contado y en lo esperado, así que lo que sobra en una columna falta en la otra. El error usa $R\frac{C}{N}(1-\frac{C}{N})(1-\frac RN)$, que no cambia si se intercambian $C$ y $N-C$. Por eso, con respuestas de sí o no, basta mostrar los residuos del sí.
:::

## Cuándo no vale
- **Si el chi cuadrado no es significativo,** no se buscan casillas.
- **Con casillas de menos de 5 esperados** el residuo no sigue la normal. Se juntan categorías con sentido.
- **Con pesos o manzanas** el error es otro. Se comparan porcentajes con el diseño: [[rao-scott]].
- **Un residuo grande no es una diferencia grande.** También crece con la muestra. Se acompaña con los porcentajes o con [[v-cramer]].

## En R
```r
tabla <- matrix(c(120, 50, 30, 40, 30, 30, 40, 40, 20), 3, byrow = TRUE)
prueba <- chisq.test(tabla); prueba$statistic      # 20.5
round(prueba$stdres, 2)                            # los ajustados
round(prueba$residuals, 2)                         # sin ajustar: 2.00 en la primera
qnorm(1 - 0.05 / (2 * 9))                          # corte 2.77
```

## Para el informe
"La preferencia varía por región (χ² = 20.5, gl = 4, p < 0.001). En la costa se prefiere más el teléfono (60 %, frente a 40 % en el resto) y en la sierra, internet (30 % frente a 17 %)."

## Dónde leerlo
La unidad de consultoría de Cornell explica <a href="https://cscu.cornell.edu/wp-content/uploads/conttableresid.pdf" target="_blank" rel="noreferrer">cómo pedir los residuos ajustados</a> en cuatro programas, y el corte de Bonferroni. En inglés.

## Explícalo sin mirar
1. Qué pregunta deja abierta el chi cuadrado.
1. Qué dos porcentajes compara un residuo ajustado.
1. Por qué el corte sube con el número de casillas.
:::modelo Qué dos porcentajes compara un residuo ajustado.
Compara el porcentaje de esa columna en la fila con el porcentaje de la misma columna en todas las demás filas juntas. Es como si la tabla se redujera a dos filas y dos columnas: esta y el resto. El resultado está en errores estándar.
- La fila contra todas las demás.
- La misma columna en las dos.
- Se lee en errores estándar.
falta | Decir que se compara con el total. Se compara con los demás, sin esa fila.
:::
