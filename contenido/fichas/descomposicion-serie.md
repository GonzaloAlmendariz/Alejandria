---
en: time series decomposition, seasonal adjustment, moving average
simbolos: ["T_t", "S_t", "R_t"]
alias: [estacionalidad, desestacionalizar, ajuste estacional, tendencia, media móvil, promedio móvil, componentes de una serie, STL, seasonal adjustment]
preguntas: ["Las ventas bajaron en enero. ¿Es grave o pasa todos los eneros?", "¿Qué significa una cifra desestacionalizada?"]
respuesta: "Una serie se separa en hacia dónde va, lo que se repite cada año y lo que sobra. Sin lo que se repite, dos meses seguidos se pueden comparar."
formula: |
  $$y_t=\n{1}{T_t}+\n{2}{S_t}+\n{3}{R_t}$$
  1 abajo | la tendencia
  2 abajo | lo propio de esa época del año
  3 abajo | lo que queda sin explicar
  lee | el dato es la tendencia más la estación más el resto.
figura: descomposicion-serie
confunde:
  - [autocorrelacion, "La autocorrelación dice cuánto se parece un mes al anterior. Aquí se separa de dónde viene ese parecido."]
---
## La idea
Las atenciones de un centro de salud suben en invierno todos los años. Si julio tiene más que junio, puede ser solo el frío. Para saberlo se separa la serie.

**1. La tendencia.** Se promedian tantos periodos seguidos como tenga un año. Así cada promedio incluye una vez cada estación, y la estación desaparece. Es una **media móvil**.

**2. La estación.** Se resta la tendencia a cada dato. Después se promedian todos los eneros, todos los febreros, y así. Lo que queda es cuánto se aparta normalmente cada mes.

**3. El resto.** Es lo que no explica ninguna de las dos. Ahí se buscan los hechos raros.

La cifra **desestacionalizada** es el dato menos su estación: $y_t-S_t$.

**Sumar o multiplicar.** Si en diciembre se vende siempre unas 50 unidades más, las partes se suman. Si se vende siempre 30 % más, y por eso el salto crece con las ventas, se multiplican. Tomar [[log|logaritmos]] convierte el segundo caso en el primero.

**Antes de separar,** se corrige el calendario. Febrero tiene 28 días: conviene usar el promedio por día.

## Un ejemplo resuelto
Atenciones por trimestre, en cientos, inventadas: 16, 24, 22, 30 el primer año y 24, 32, 30, 38 el segundo.

Con cuatro trimestres, el centro del promedio cae entre dos de ellos. Para centrarlo se toman cinco y a los dos de los extremos se les da medio peso:
:::anota
$$T_3=\frac{\n{1}{\tfrac12\cdot16}+24+22+30+\n{2}{\tfrac12\cdot24}}{4}=\n{3}{24}$$
1 arriba | primer trimestre del año 1
2 arriba | primer trimestre del año 2
3 abajo | tendencia del trimestre 3
:::

El tercer trimestre tuvo 22, dos menos que la tendencia. Haciendo lo mismo con los demás, las estaciones son $-4,\;+2,\;-2$ y $+4$, que suman cero.

**¿Bajaron las atenciones al empezar el segundo año?** Pasaron de 30 a 24. Sin la estación, pasaron de $30-4=26$ a $24+4=28$. Subieron.

## Problemas
### Media móvil centrada
Cinco trimestres seguidos dan 10, 14, 18, 14 y 18. ¿Cuál es la tendencia del tercero?
:::respuesta 15
Correcto.
:::
:::si 14.8
Promediaste los cinco por igual. El primero y el último son el mismo trimestre de dos años, así que cada uno vale la mitad.
:::
:::pista
$(5+14+18+14+9)/4$.
:::
:::solución
$60/4=15$.
:::
### Ventas de diciembre sin la estación
En diciembre se vendieron 540 unidades. El factor de diciembre es 1.35: se vende 35 % más que en un mes normal. ¿Cuál es la cifra desestacionalizada?
:::respuesta 400
Correcto.
:::
:::si 351
Quitaste 35 % de 540. El 35 % se había agregado sobre un número menor.
:::
:::si 729
Multiplicaste. Quitar la estación es dividir.
:::
:::pista
¿Qué número, multiplicado por 1.35, da 540?
:::
:::solución
$540/1.35=400$.
:::
### Comparación que sirve
Las matrículas de marzo son el triple de las de febrero. ¿Qué comparación dice si este año va mejor?
:::opciones
- Marzo con marzo del año pasado, o las cifras desestacionalizadas de febrero y marzo :: Correcto. Las dos quitan el efecto del inicio de clases.
- Marzo con febrero :: Marzo siempre gana, porque empiezan las clases.
- Marzo con el promedio del año :: También ganaría siempre.
:::
:::pista
¿Qué tiene marzo todos los años?
:::
:::solución
La comparación anual es simple. La desestacionalizada avisa antes de un cambio, porque no mezcla lo que pasó en los once meses del medio.
:::

## Cuándo no vale
- **Con menos de dos o tres años,** no se sabe qué se repite.
- **En los extremos.** La media móvil no llega al primer ni al último medio año. Los programas lo completan con un pronóstico, y por eso **la última cifra desestacionalizada se corrige** cuando llegan datos nuevos.
- **Fiestas que cambian de fecha,** como Semana Santa, no son estación. Se agregan aparte.
- **Si la costumbre cambia,** como las compras por internet, la estación de hace diez años ya no sirve. El método STL la deja cambiar poco a poco.
- **No se usa una serie desestacionalizada** para una regresión que ya incluye los meses. Se quitaría dos veces.
- **Para juzgar un cambio con pocos periodos,** se compara con lo esperable en esa época: [[caso-mensual]].

## En R
```r
y <- ts(c(16, 24, 22, 30, 24, 32, 30, 38), frequency = 4)
d <- decompose(y); d$trend                                               # NA NA 24 26 28 30 NA NA
round(d$figure, 2)                                                       # -4  2 -2  4
y - d$seasonal                                                           # 20 22 24 26 28 30 32 34
```
Con más años conviene `stl(y, s.window = "periodic")`, o el paquete `seasonal` para el método que usan las oficinas de estadística.

## Para el informe
"Las atenciones pasaron de 3000 a 2400 entre el cuarto y el primer trimestre. Esa baja ocurre todos los años. Sin el efecto de la época, subieron de 2600 a 2800."

## Dónde leerlo
<a href="https://otexts.com/fpp2/decomposition.html" target="_blank" rel="noreferrer">Forecasting: Principles and Practice, capítulo 6</a>, de Hyndman y Athanasopoulos, en inglés: medias móviles, la descomposición clásica con sus defectos y las que se usan hoy.
