---
en: law of large numbers and central limit theorem
simbolos: [LGN, TLC, CLT, LLN]
alias: [teorema del límite central, teorema central del límite, normal, campana, distribución normal, gauss, central limit theorem, puntaje z]
preguntas: ["¿Por qué aparece siempre la campana?", "¿Mis datos tienen que ser normales?", "¿Con 30 casos ya alcanza?"]
respuesta: "Con más casos, el promedio se acerca al valor real, y sus errores toman forma de campana aunque los datos no la tengan."
formula: |
  $$P\bigl(\n{1}{|\bar y-\mu|\ge\varepsilon}\bigr)\le\frac{{\n{2}{\sigma^2}}}{\n{3}{n}\,\varepsilon^2}$$
  1 arriba | tu promedio falla por mucho
  2 arriba | cuánto varía la gente
  3 abajo | con más casos, menos fallas grandes
  lee | la probabilidad de alejarse de la media en épsilon o más no pasa de la varianza dividida entre $n$ por épsilon al cuadrado.
figura: grandes
confunde:
  - [error-estandar, "**\"Después de varios resultados altos vienen otros bajos que los compensan.\"** Es falso si los casos son independientes. El promedio se acerca al valor real porque los primeros casos pesan cada vez menos. El error estándar dice qué tan ancha es la montaña. El límite central dice qué forma tiene."]
---
## La idea
Son dos resultados distintos.

**Ley de los grandes números.** Con más casos se acerca al valor real. Para demostrarlo, llama $\varepsilon$ a un error que te preocupa. En cada muestra que falla por $\varepsilon$ o más, el error al cuadrado vale al menos $\varepsilon^2$. Si esas muestras son una parte $P$ del total, el promedio de los errores al cuadrado es al menos $\varepsilon^2P$. Y ese promedio es la varianza de $\bar y$, que en casos independientes vale $\sigma^2/n$:
:::anota
$$\n{1}{\frac{\sigma^2}n}\ge\n{2}{\varepsilon^2}\,\n{3}{P(|\bar y-\mu|\ge\varepsilon)}$$
1 arriba | el promedio de todos los errores al cuadrado
2 abajo | lo menos que aporta cada falla grande
3 arriba | qué parte de las muestras falla así
:::
Divide entre $\varepsilon^2$ y sale la fórmula de arriba, la **desigualdad de Chebyshev**. El lado derecho baja a cero cuando $n$ crece.

**Teorema central del límite.** La montaña de promedios se parece a una campana, tenga la forma que tenga la población. Ese parecido permite usar el 1.96.
:::anota
$$\frac{{\n{1}{\bar y-\mu}}}{\n{2}{\sigma/\sqrt n}}\;\text{se reparte casi como una normal}$$
1 arriba | cuánto falló tu promedio
2 abajo | medido en errores estándar
:::
Aquí se enuncia sin demostrar. La prueba está en [[tcl-demo|el capítulo 20]].

**No pide que tus datos sean normales.** Pide que ningún caso pese demasiado en el promedio.

## Un ejemplo resuelto
En la Ciudad, $\sigma\approx9$ soles. Con 100 hogares, ¿qué tan seguido falla el promedio por 3 soles o más?

**Chebyshev** solo asegura que no pasa del 9 %:
:::anota
$$\frac{\n{1}{81}}{\n{2}{100}\cdot\n{3}{9}}=0.09$$
1 arriba | la varianza: 9 al cuadrado
2 abajo | hogares
3 abajo | los 3 soles, al cuadrado
:::
Vale para cualquier población, y por eso da un límite tan alto.

**La campana** dice que 3 soles son $3/0.9=3.33$ errores estándar: cerca de 0.1 %.

:::repite
- Varianza de los hogares | 81 | 64 | 100 | 36
- Hogares | 100 | 64 | 400 | 144
- Falla que preocupa, en soles | 3 | 2.5 | 2 | 1.5
- Error estándar :: la raíz de la varianza entre los hogares | 0.9 | 1 | 0.5 | [0.5]
- Falla en errores estándar :: la falla entre el error estándar | 3.33 | 2.5 | [4] | [3]
- Límite de Chebyshev :: 1 entre lo anterior al cuadrado | 0.09 | [0.16] | [0.06] | [0.11]
si Límite de Chebyshev | 0.30 | 0.40 | 0.25 | 0.33 | Falta elevar al cuadrado antes de dividir.
:::

## Problemas
### Cota sin suponer una distribución
La desviación estándar es 12 y tienes 400 casos independientes. Según Chebyshev, ¿cuál es el máximo de muestras que fallan por 2 o más? Responde en porcentaje.
:::respuesta 9 %
Correcto: 144/(400 × 4) = 0.09.
:::
:::si 36
Falta dividir entre el error que preocupa, al cuadrado.
:::
:::si 18
El 2 va al cuadrado.
:::
:::si 0.09
Ese es el resultado como proporción. En porcentaje son 9.
:::
:::pista
Varianza entre $n\,\varepsilon^2$.
:::
:::solución
:::anota
$$\frac{\n{1}{144}}{\n{2}{400}\cdot\n{3}{4}}=0.09$$
1 arriba | 12 al cuadrado
2 abajo | casos
3 abajo | el error de 2, al cuadrado
:::
O sea 9 %. Con la campana sería menos de 0.1 %.
:::
### Histograma de ingresos
Tienes 5000 ingresos muy desiguales: la mayoría bajos y unos pocos altísimos. ¿Qué forma tiene el histograma de esos 5000?
:::opciones
- La misma forma desigual de la población :: Correcto. Juntar más casos muestra mejor la población, no la cambia.
- Una campana, porque son más de 30 :: La campana aparece en los promedios de muchas muestras, no en los datos.
- Una campana si la muestra fue sorteada :: El sorteo hace que la muestra se parezca a la población, y la población es desigual.
:::
:::pista
¿De qué habla el límite central: de los hogares o de sus promedios?
:::
:::solución
La primera. Muchas veces se escucha que con 30 casos los datos se vuelven normales, y es falso.
:::

## Cuándo no vale
- **30 no es una regla general.** Con datos parejos alcanza con menos. Con ingresos o con sucesos raros pueden hacer falta cientos.
- **Si los casos no son independientes,** como vecinos de una manzana, la varianza no es $\sigma^2/n$ y el promedio tarda más en acercarse.
- **Más casos no corrigen un sesgo.** El promedio se acerca al valor de la gente que alcanzas, aunque no sea la que te interesa.
- **Que el promedio llega al valor real** lo dice otro teorema: [[grandes-numeros]]. Para una garantía sin campana está [[chebyshev]].

## En R
```r
set.seed(1)
prom <- replicate(5000, mean(rexp(40, 1/20)))
sd(prom); 20 / sqrt(40)   # el segundo es 3.16
hist(prom)
```

## Dónde leerlo
@lohr(A.2) repasa esperanza y varianza. En @lohr(2.5) está el límite central para muestras de una población finita.
