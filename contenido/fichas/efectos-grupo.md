---
en: heterogeneous treatment effects, subgroup analysis
simbolos: ["τ_a", "τ_b"]
alias: [efectos heterogéneos, efectos distintos por grupo, heterogeneidad del efecto, heterogeneous treatment effects, análisis por subgrupos, moderación, moderador]
preguntas: ["¿El programa sirvió más a las mujeres que a los hombres?", "En un grupo es significativo y en el otro no, ¿son distintos?"]
respuesta: "Es la comparación del efecto en un grupo con el efecto en otro. Se prueba la diferencia entre los dos efectos, no cada uno por separado."
formula: |
  $$z=\frac{\n{1}{\hat\tau_a-\hat\tau_b}}{\n{2}{\sqrt{\text{EE}_a^2+\text{EE}_b^2}}}$$
  1 arriba | cuánto más ayudó a un grupo que al otro
  2 abajo | el error de esa diferencia, mayor que el de cada uno
  lee | la diferencia entre los dos efectos, dividida entre la raíz de la suma de sus errores estándar al cuadrado.
figura: efectos-grupo
confunde:
  - [interaccion, "**\"Funcionó en las mujeres y no en los hombres, porque solo en ellas es significativo.\"** Es falso. Hay que probar la diferencia entre los dos efectos. La otra ficha muestra cómo se escribe en una regresión. Aquí, cómo se decide si hay diferencia."]
  - [subgrupos, "Esa ficha estima un dato dentro de un grupo. Aquí se comparan dos efectos."]
  - [enfoque-genero, "Esa dice qué preguntar para no pasar por alto a mujeres ni a hombres. Esta, cómo probar que dos grupos responden distinto."]
---
## La idea
El efecto promedio puede esconder que a unos les sirvió mucho y a otros nada. Interesa saberlo, porque dice a quién dirigir el programa. También es la parte de un informe donde más se encuentran cosas que no existen.

**Dos resultados y una comparación.** Mujeres: 6 puntos, con error estándar 2.5. Hombres: 3 puntos, con el mismo error. El primero es estadísticamente significativo y el segundo no.
:::anota
$$z=\frac{\n{1}{6-3}}{\n{2}{\sqrt{2.5^2+2.5^2}}}=\frac{3}{3.54}=\n{3}{0.85}$$
1 arriba | la diferencia entre los efectos
2 abajo | su error: 1.4 veces el de cada uno
3 arriba | muy lejos de 1.96
:::
Los datos son compatibles con que el programa sirva igual a los dos.

**Muchos grupos, muchas alarmas.** Si el programa no sirve a nadie y se miran 14 grupos que no se superponen, hay 51 % de probabilidad de encontrar al menos uno "significativo". Un hallazgo por grupo pesa más si se anunció antes de ver los datos, si tiene una explicación y si aparece en otro estudio.

**Grupos que se pueden usar.** Los definidos con datos de antes del programa: edad, sexo, pobreza inicial. Un grupo formado después, como "los que más asistieron", mezcla el efecto con quiénes son.

## Problemas
### Diferencia entre dos regiones
En la costa el efecto fue de 8 puntos, con error estándar 3. En la sierra, de 2, con error estándar 4. ¿Cuánto vale $z$ para la diferencia?
:::respuesta 1.2
Correcto. No alcanza 1.96.
:::
:::si 0.857 resta
Sumaste los errores estándar. Se suman sus cuadrados y se saca la raíz.
:::
:::si 0.24 sin-raiz
Falta la raíz en el denominador.
:::
:::pista
$\sqrt{3^2+4^2}=5$.
:::
:::solución
$(8-2)/\sqrt{9+16}=6/5=1.2$. En la costa, $8/3=2.7$ es significativo. En la sierra, $2/4=0.5$ no. La diferencia entre las dos regiones tampoco lo es.
:::
### Alarma en al menos un grupo
Un programa sin ningún efecto se analiza por separado en 6 grupos que no se superponen, cada uno con una prueba al 5 %. ¿Qué probabilidad hay de anunciar un efecto en alguno?
:::respuesta 0.265 0.003
Correcto: más de una de cada cuatro veces.
:::
:::si 0.3
Sumaste 0.05 seis veces. Es una buena aproximación por arriba, pero cuenta dos veces los casos con dos alarmas.
:::
:::si 0.05
Ese es el riesgo de una sola prueba.
:::
:::pista
$0.95^6$ es la probabilidad de que no salte ninguna.
:::
:::solución
$1-0.95^6=1-0.735=0.265$.
:::
### Grupo formado después
"Entre quienes asistieron a más de 8 sesiones, el efecto es de 15 puntos. Entre los demás, de 2." Se compara a cada grupo con el control completo. ¿Qué se concluye?
:::opciones
- No se sabe si se debe a las sesiones o a quiénes asisten más :: Correcto. Los constantes ya eran distintos. Compararlos con todo el control deshace el sorteo.
- Que conviene exigir más de 8 sesiones :: Solo si la causa son las sesiones, y eso es lo que falta saber.
- Que el programa sirve únicamente a los constantes :: Puede ser que a ellos les habría ido mejor de todas formas.
:::
:::pista
¿Se conocía ese grupo antes del sorteo?
:::
:::solución
La primera. Para saber cuántas sesiones convienen se sortea el número de sesiones: ve [[varias-versiones|varias versiones de un programa]].
:::

## Cuándo no vale
- **Con muchas características posibles,** un modelo puede proponer los grupos. Hay que [[a-quien-sirve|comprobarlos con otra gente]].
- **Que no se vea una diferencia no prueba que el efecto sea igual.** Detectar una diferencia del tamaño de la mitad del efecto necesita [[emd|16 veces más muestra]].
- **Los dos efectos tienen que venir de personas distintas.** Si los grupos comparten manzanas, la fórmula necesita la covarianza.
- **Una diferencia entre grupos no dice por qué.** Si en la sierra sirve menos, puede ser por el clima, por el ejecutor o porque llegó tarde.

## En R
```r
z_dif <- function(a, ee_a, b, ee_b) (a - b) / sqrt(ee_a^2 + ee_b^2)
z_dif(6, 2.5, 3, 2.5)       # 0.85
z_dif(8, 3, 2, 4)           # 1.2
# en una regresión, es el coeficiente de con:mujer
# lm_robust(y ~ con * mujer, data = d)
```

## Para el informe
:::anota
"El efecto fue de 6 puntos en mujeres y de 3 en hombres. {1:La diferencia entre los dos no es estadísticamente significativa}, y {2:el estudio no se diseñó para detectarla}."
1 arriba | la prueba que corresponde
2 abajo | para que no se lea como "son iguales"
:::

## Dónde leerlo
- Gelman, <a href="https://statmodeling.stat.columbia.edu/2018/03/15/need16/" target="_blank" rel="noreferrer">sobre la muestra que pide una interacción</a>, con la cuenta completa. En inglés.
- Athey e Imbens, <a href="https://arxiv.org/pdf/1607.00698" target="_blank" rel="noreferrer">The Econometrics of Randomized Experiments</a>, sección 10, sobre cómo buscar grupos sin engañarse.
