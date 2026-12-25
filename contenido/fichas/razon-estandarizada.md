---
en: standardized mortality ratio, indirect standardization
simbolos: ["O/E"]
alias: [estandarización indirecta, SMR, REM, razón de mortalidad estandarizada, observados entre esperados, casos esperados, standardized mortality ratio]
preguntas: ["¿Este distrito tiene más casos de los que le tocan?", "¿Cómo ajusto por edad si tengo muy pocos casos?"]
respuesta: "Se calcula cuántos casos habría si el lugar tuviera las tasas de referencia en cada edad. La razón divide los observados entre esos esperados."
formula: |
  $$\text{RE}=\frac{\n{1}{O}}{\n{2}{E}},\qquad E=\sum_kn_k\,\n{3}{t_k^{\text{ref}}}$$
  1 arriba | casos observados en el lugar
  2 abajo | los que habría con las tasas de referencia
  3 arriba | la tasa del país en cada edad
  lee | la razón estandarizada es los observados entre los esperados.
calculadora: razon-estandarizada
confunde:
  - [ajuste-edad, "**\"Si un distrito tiene 1.8 y otro 1.05, el primero está peor.\"** Es falso como regla: cada razón usa las edades de su propio distrito. Cada una se compara con la referencia, no entre ellas."]
---
## La idea
Un distrito con 35 000 habitantes tuvo 12 muertes por una causa. Repartidas en cinco grupos de edad, algunas celdas quedan en 0 o 1, y una tasa por edad con esos números no dice nada.

La salida es darle la vuelta al ajuste. En lugar de llevar las tasas del distrito a una población estándar, se llevan **las tasas del país a la población del distrito**. Salen los casos que se esperarían. Solo hace falta el total observado, sin sus edades.

- Igual a 1: tantos como se esperaba.
- 1.20: un 20 % más de lo esperado, para la gente que vive ahí.
- 0.85: un 15 % menos.

Su error viene sobre todo de $O$. Para el intervalo se trabaja con el logaritmo:
:::anota
$$\text{RE}\cdot e^{\pm\n{1}{1.96}/\sqrt{\n{2}{O}}}$$
1 arriba | confianza de 95 %
2 abajo | los casos observados
:::

## Un ejemplo resuelto
Un distrito tiene 30 000 personas menores de 60 y 5 000 de 60 o más. En el país mueren 2 y 20 por mil. En el distrito hubo 136 muertes.
:::anota
$$E=30\,000\cdot0.002+5\,000\cdot0.020=\n{1}{160},\qquad\text{RE}=\frac{136}{160}=\n{2}{0.85}$$
1 abajo | 60 de menores y 100 de mayores
2 arriba | 15 % menos de lo esperado
:::

El intervalo es $0.85\cdot e^{\pm1.96/\sqrt{136}}$: de 0.72 a 1.01. Los datos son compatibles con que no haya diferencia.

**Por qué dos razones no se comparan.** En dos distritos, la mortalidad de los jóvenes es el doble de la del país (4 por mil) y la de los mayores es igual (20 por mil). El riesgo a cada edad es el mismo en los dos:

| | Menores de 60 | 60 o más | Esperadas | Observadas | Razón |
|:--|--:|--:|--:|--:|--:|
| Distrito joven | 40 000 | 1 000 | 100 | 180 | 1.80 |
| Distrito mayor | 5 000 | 10 000 | 210 | 220 | 1.05 |

La razón pesa más las edades que cada distrito tiene. En el joven manda la edad con problemas.

## Problemas
### Casos esperados
Una escuela tiene 200 alumnas y 300 alumnos. En la región abandona el 5 % de las mujeres y el 8 % de los hombres. ¿Cuántos abandonos se esperan en la escuela?
:::respuesta 34
Correcto.
:::
:::si 32.5
Usaste el promedio de los dos porcentajes. Hay más hombres que mujeres.
:::
:::pista
$200\times0.05+300\times0.08$.
:::
:::solución
$10+24=34$. Si abandonaron 51, la razón es 1.5: la mitad más de lo que correspondía a sus alumnos.
:::
### Límite inferior de una razón
Se observan 48 casos y se esperaban 40. ¿Cuál es el límite inferior del intervalo al 95 %?
:::respuesta 0.90 0.006
Correcto.
:::
:::si 0.92
Restaste el margen en lugar de dividir. El intervalo se arma con el logaritmo.
:::
:::pista
$\text{RE}=1.2$ y $1.96/\sqrt{48}=0.283$.
:::
:::solución
$1.2\cdot e^{-0.283}=0.90$, y el superior es 1.59. Un 20 % más de lo esperado, con 48 casos, puede ser azar.
:::
### Lista de distritos
Un boletín ordena 40 distritos de mayor a menor razón estandarizada y dice quién está peor. ¿Cuál es el problema?
:::opciones
- Cada razón usa las edades de su distrito, y las más extremas suelen ser de distritos chicos :: Correcto. Se compara cada una con 1 y se muestra su intervalo.
- Ninguno, para eso se ajusta por edad :: Se ajustó cada una frente a la referencia. Entre ellas no comparten pesos.
- Falta multiplicar por 100 :: Unos la escriben 1.2 y otros 120. El orden es el mismo.
:::
:::pista
Dos distritos con el mismo riesgo a cada edad, ¿pueden tener razones distintas?
:::
:::solución
Para comparar distritos entre sí se usa la [[ajuste-edad|estandarización directa]], si hay casos suficientes, o un modelo de [[regresion-conteos|Poisson]] con la edad. Para ver cuáles se apartan de verdad, un [[distritos-chicos|gráfico de embudo]].
:::

## Cuándo no vale
- **Para comparar dos lugares entre sí,** salvo que tengan edades parecidas.
- **Si las tasas de referencia vienen de otra época o país,** la razón mide también esa distancia.
- **Con cero casos observados** el intervalo por logaritmo no se puede calcular. Se usa uno exacto de Poisson.
- **Si el lugar es parte grande de la referencia,** la razón se acerca a 1 sola: se está comparando en parte consigo mismo.

## En R
```r
E <- sum(c(30000, 5000) * c(0.002, 0.020)); O <- 136
O / E                                                # 0.85
round(O / E * exp(c(-1, 1) * 1.96 / sqrt(O)), 2)     # 0.72 1.01
round(poisson.test(O, E)$conf.int, 2)                # exacto: 0.71 1.01
```

## Para el informe
"En el distrito hubo 136 muertes. Con las tasas nacionales y las edades de su población se esperaban 160. La razón es 0.85 (intervalo al 95 %: de 0.72 a 1.01), sin evidencia clara de una diferencia."

## Dónde leerlo
<a href="https://healthknowledge.org.uk/e-learning/epidemiology/specialists/standardisation" target="_blank" rel="noreferrer">Standardisation</a>, de Health Knowledge, en inglés, con los dos métodos resueltos. La advertencia sobre comparar razones está en <a href="https://www.cdc.gov/nchs/data/statnt/statnt06rv.pdf" target="_blank" rel="noreferrer">Direct Standardization</a>, del centro de estadísticas de salud de Estados Unidos.
