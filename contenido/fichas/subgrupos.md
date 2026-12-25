---
en: domain estimation, subpopulations
simbolos: ["dᵢ"]
alias: [subpoblación, subpoblaciones, dominio, dominios, subgrupo, filtrar la base, subset, analizar solo a mujeres, domain, subpop]
preguntas: ["¿Puedo filtrar la base y quedarme solo con las mujeres?", "¿Por qué usar subset sobre el diseño y no sobre los datos?"]
respuesta: "Se declara el diseño con toda la base y después se toma el subgrupo. Los conglomerados sin nadie del subgrupo también cuentan para el error."
formula: |
  $$\n{1}{z_g}=\n{2}{\sum_{i\in g}}\n{3}{w_i}\,\n{4}{d_i}\,y_i$$
  1 arriba | lo que aporta la manzana $g$ al total del subgrupo
  2 abajo | suma a toda su gente
  3 arriba | a cuántos representa cada uno
  4 abajo | 1 si es del subgrupo, 0 si no
  lee | quien no es del subgrupo se queda en la base y suma cero.
figura: subgrupos
confunde:
  - [estratos, "**\"Para analizar solo a las mujeres, se borra antes al resto de la base.\"** Es falso para el error estándar. Al borrar filas pueden desaparecer conglomerados enteros, que también cuentan. En un estrato fijaste cuántas entrevistas hacer. En un subgrupo, ese número salió del azar."]
---
## La idea
Quieres el total de horas de trabajo de los adolescentes. Sorteaste 5 manzanas y en 2 no vive ninguno. ¿Las borras?

El error mide cuánto habría cambiado tu resultado con otras manzanas. Que algunas aporten mucho y otras nada es justamente lo que lo hace cambiar. Si las borras, las que quedan se parecen más entre sí y el error sale chico.

**Solución.** Deja a todos en la base y crea una variable que vale $y$ si la persona está en el subgrupo y 0 si no. El total del subgrupo es el total de esa variable, así que valen las fórmulas del [[ultimo|conglomerado último]], con todas las manzanas y también con sus ceros.

**Para un promedio** se usa la [[razon|razón]] entre el total de $d_iy_i$ y el total de $d_i$: el número de personas del subgrupo también lo decidió el azar. Ahí una manzana sin nadie aporta cero a la varianza, pero sigue contando en $c$ y en los grados de libertad.

## Un ejemplo resuelto
Cinco manzanas, en un solo estrato. Sus aportes al total estimado, ya con pesos, son 40, 0, 60, 0 y 50. El total es 150.

**Con las cinco.** El promedio por manzana es 30, y los cuadrados de los desvíos suman $100+900+900+900+400=3200$:
:::anota
$$\widehat V=\n{1}{\frac54}\cdot\n{2}{3200}=4000,\qquad\text{error}=\n{3}{63.2}$$
1 arriba | cinco manzanas, entre cinco menos una
2 abajo | los dos ceros ponen 1800 de aquí
3 arriba | la raíz de 4000
:::

**Si borras las vacías.** Quedan 40, 60 y 50:
:::anota
$$\widehat V=\n{1}{\frac32}\cdot\n{2}{200}=300,\qquad\text{error}=\n{3}{17.3}$$
1 arriba | el cálculo supone que sorteaste tres
2 abajo | se parecen mucho entre sí
3 arriba | casi cuatro veces menor que el correcto
:::

El total es el mismo, 150.

## Problemas
### Error del total con centros sin casos
Cuatro centros aportan 30, 0, 30 y 0 al total estimado de casos de una enfermedad. ¿Cuál es el error estándar del total?
:::respuesta 34.64 0.05
Correcto, con los ceros adentro.
:::
:::si 0
Eso sale al borrar los centros sin casos: quedan dos iguales y parece que no hubiera error.
:::
:::si 30 n-menos-1
Falta el factor $\tfrac c{c-1}$, que aquí es $\tfrac43$.
:::
:::pista
$\tfrac43\sum(z_g-15)^2$.
:::
:::solución
:::anota
$$\sqrt{\n{1}{\tfrac43}\cdot\n{2}{4\cdot15^2}}=\sqrt{1200}\approx34.6$$
1 arriba | cuatro centros, con los vacíos
2 abajo | los cuatro están a 15 del promedio, que es 15
:::
:::
### Orden del análisis por subgrupo
¿Qué haces para analizar solo a las mujeres?
:::opciones
- Declaras el diseño con toda la base y después tomas el subgrupo :: Correcto. Así el programa sabe cuántos conglomerados había.
- Filtras la base y después declaras el diseño :: Los conglomerados sin mujeres desaparecen, y los estratos pueden quedar con uno solo.
- Pones peso cero a los hombres y borras las filas con peso cero :: Lo primero sirve. Al borrar las filas se pierden los conglomerados.
:::
:::pista
¿En qué momento se cuenta cuántos conglomerados hay?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si todos los conglomerados tienen gente del subgrupo,** filtrar antes da casi lo mismo. Con mujeres y hombres rara vez se nota. Con un grupo poco común, sí.
- **Si el subgrupo es un estrato completo,** no hay problema: el diseño ya lo trata aparte.
- **Con muy pocos casos** el cálculo es correcto, pero el error es demasiado grande: [[publicable|criterios para publicar un dato]].
- **Antes de empezar,** calcula cuántos casos útiles te quedan: [[evaluar-base|evaluación de una base ajena]].
- **La tabla completa por grupos,** con su intervalo, se pide como muestra [[tablas-diseno]].

:::anota
$$\bar y_{\text{sub}}=\frac{\n{1}{\sum w_id_iy_i}}{\n{2}{\sum w_id_i}}$$
1 arriba | el total del subgrupo
2 abajo | cuántos son: también lo decidió el sorteo
:::

## En R
```r
library(survey)
d <- svydesign(ids = ~upm, strata = ~estrato, weights = ~peso,
               data = base, nest = TRUE)
svymean(~ingreso, subset(d, sexo == "mujer"))    # bien

# mal: subset(base, sexo == "mujer") y después svydesign()
```

## Para el informe
:::anota
"Las estimaciones por subgrupo {1:conservan todos los estratos y conglomerados} de la muestra."
1 abajo | también las manzanas donde no salió nadie del subgrupo
:::

## Dónde leerlo
@lohr(4.3) trata los dominios como una razón.
