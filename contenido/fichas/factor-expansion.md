---
en: survey weighting steps
simbolos: [d, f, g]
alias: [factor de expansión, construir pesos, pasos de ponderación, peso final, ajuste por no respuesta, elevación, weighting steps, expansion factor]
preguntas: ["¿Cómo se construye el factor de expansión?", "¿En qué orden se ajustan los pesos?", "¿Por qué el peso final no es N entre n?"]
respuesta: "Es el peso final de cada persona: su peso del sorteo, corregido paso a paso por quienes no contestaron, por su hogar y por los totales conocidos."
formula: |
  $$w=\n{1}{d}\cdot\n{2}{f}\cdot\n{3}{M}\cdot\n{4}{g}$$
  1 abajo | uno entre la probabilidad de su vivienda
  2 arriba | carga con quienes no contestaron
  3 abajo | adultos entre los que se sorteó
  4 arriba | lo que falta para llegar al censo
  lee | cuatro números multiplicados. Cada uno corrige una cosa.
figura: factor-expansion
confunde:
  - [calibracion, "**\"El factor de expansión es la calibración.\"** Es falso: la calibración es el último ajuste. Si la muestra tuvo probabilidades distintas y se empieza con todos los pesos iguales, calibrar por sexo y edad no lo repara."]
---
## La idea
Cada paso responde a una pregunta sobre lo que ocurrió con la muestra. **El orden importa**, porque cada uno trabaja con lo que dejó el anterior.

| Paso | Qué corrige | Con qué se multiplica |
|:--|:--|:--|
| 1. Peso base, $d$ | Probabilidades distintas de cada vivienda | [[inclusion|uno entre la probabilidad]] |
| 2. No se supo si servía | Viviendas nunca abiertas | Reparte su peso entre las conocidas |
| 3. No servía | Vacías y negocios | Salen: peso cero |
| 4. No contestó, $f$ | Falta de respuesta | [[no-responde|uno entre la tasa]] de su grupo |
| 5. Una persona por hogar, $M$ | El segundo sorteo | [[persona-hogar|adultos del hogar]] |
| 6. Calibración, $g$ | Diferencias con el censo | [[calibracion|totales conocidos]] |
| 7. Recorte | Pesos enormes | [[recorte|un tope]], y se calibra otra vez |

**Una prueba después de cada paso.** La suma de los pesos tiene que dar algo que conoces: en el paso 1, las viviendas del marco; después del 3, las viviendas ocupadas; después del 6, la población del censo. Si un paso se aleja mucho, hay un error antes.

**Qué se guarda en la base:** el peso de cada paso en su columna, el estrato y la manzana. Con solo el peso final nadie puede calcular bien el margen ni encontrar una falla.

## Un ejemplo resuelto
Una vivienda salió con probabilidad $1/120$. En su grupo contestó el 70 %. La persona se sorteó entre 3 adultos. En su región los pesos suman 25 000 y el censo dice 27 000.
:::anota
$$\n{1}{120}\cdot\n{2}{\frac1{0.70}}\cdot3\cdot\n{3}{\frac{27\,000}{25\,000}}=555$$
1 abajo | peso del sorteo
2 arriba | representa también a quienes no abrieron
3 abajo | le faltaba 8 %
:::

Paso a paso: 120, 171, 514 y 555 personas.

**Qué parte vino de cada cosa.** El mayor salto lo dio el número de adultos. El ajuste al censo es de 8 %: chico, y es buena señal. Si fuera de 1.5 o más, la muestra o la lista perdieron a mucha gente de esa región.

## Problemas
### Peso final
El peso base es 80. En su grupo contestó el 80 %. La persona vive con otro adulto. El ajuste al censo es 1.10. ¿Cuál es su peso final?
:::respuesta 220
Correcto.
:::
:::si 140.8
Multiplicaste por la tasa de respuesta. Se divide: los que contestaron cargan con los que no.
:::
:::si 110
Faltan los adultos del hogar. Son dos contando a la persona.
:::
:::pista
$80\div0.80$, por 2, por 1.10.
:::
:::solución
$$\frac{80}{0.80}\cdot2\cdot1.10=220$$
:::
### Suma de los pesos
Después del ajuste al censo, los pesos suman 31 000 y la población es 26 000. ¿Qué buscas?
:::opciones
- Un error en el último paso, porque calibrar obliga a que coincidan :: Correcto. Suele ser una categoría sin casos o personas sin edad que no entraron en la calibración.
- Nada, porque el muestreo tiene margen de error :: Los totales de calibración coinciden siempre. Ese paso está hecho para eso.
- Una falta de respuesta más alta de lo previsto :: Eso se nota en el paso 4. El 6 llega al censo de todos modos.
:::
:::pista
¿Qué obliga a cumplir la calibración?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Los pesos no arreglan una mala lista.** Quien no podía salir no tiene a nadie que lo represente, salvo por la calibración, y con supuestos.
- **Cada paso agrega variación.** Se calcula el [[desiguales|efecto de los pesos]] al final. Por encima de 2, conviene revisar.
- **Para hogares no se usa el paso 5.** Una base suele traer dos pesos.
- **Los pesos "normalizados",** que suman el número de entrevistas, dan los mismos porcentajes y ningún total. Un programa que los toma por casos se equivoca en el margen.

## En R
```r
d <- 120; f <- 1 / .70; M <- 3; g <- 27000 / 25000
round(cumprod(c(base = d, respuesta = f, persona = M, censo = g)))   # 120 171 514 555
# con la base: survey::svydesign(), y luego calibrate() o rake()
```

## Para el informe
:::anota
"El factor de expansión parte de {1:la probabilidad de selección}, corrige la falta de respuesta por estrato y el número de adultos del hogar, y se calibra {2:a los totales del censo por región, sexo y edad}."
1 arriba | siempre el primer paso
2 abajo | qué totales y de qué fuente
:::

## Dónde leerlo
- @lohr(7.2) y @lohr(8.5) explican los pesos y su ajuste por falta de respuesta.
- <a href="https://repositorio.cepal.org/server/api/core/bitstreams/f04569e6-4f38-42e7-a32b-e0b298e0ab9c/content" target="_blank" rel="noreferrer">CEPAL (2024)</a>, abierto y en español, da recomendaciones de calidad para encuestas de hogares.
