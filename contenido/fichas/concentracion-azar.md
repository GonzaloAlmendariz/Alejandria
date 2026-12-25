---
en: crime concentration, marginal crime concentration
simbolos: []
alias: [concentración de delitos, puntos calientes, calles con más robos, mapa del delito, concentración por azar, hot spots, crime concentration]
preguntas: ["¿Es mucho que la mitad de los robos ocurra en pocas calles?", "¿Los puntos calientes son reales o suerte?"]
respuesta: "Con pocos delitos y muchas calles, el azar solo ya los junta en unas cuantas. La concentración de verdad es lo que pasa de esa cifra."
formula: |
  $$h=\n{1}{c}\left[1-\left(1-\frac1c\right)^{\n{2}{r}}\right]$$
  1 abajo | cuadras que hay
  2 arriba | robos ocurridos
  lee | las cuadras tocadas son todas, menos las que se salvan de cada robo por azar.
figura: concentracion-azar
apuesta:
  p: "En un distrito de 100 cuadras hubo 50 robos, repartidos al azar. ¿En cuántas cuadras distintas cayeron, más o menos?"
  o: ["En 40", "En 50", "En 25"]
  x: "Algunas cuadras reciben dos o tres por casualidad. Las otras 60 quedan sin ninguno."
confunde:
  - [concentracion-mercado, "**\"Todos los robos ocurrieron en el 25 % de las cuadras: hay que patrullar solo ahí.\"** Es falso si por azar habrían ocurrido en el 39 %. En la otra ficha hay pocas empresas y muchas ventas. Aquí hay más lugares que hechos, y eso crea concentración sola."]
---
## Notación
Un distrito registra dónde ocurrió cada robo. Son datos inventados.

- $c$ | **Cuadras** del distrito. | $200$
- $r$ | **Robos** en el año. | $100$
- $h$ | **Cuadras con al menos un robo,** en promedio, si caen al azar. | $78.8$
- $o$ | **Cuadras con al menos un robo** en los datos. | $50$

## Definición y supuestos
"Al azar" quiere decir dos cosas:
1. Cada robo cae en cualquier cuadra con la misma probabilidad, $\frac1c$.
1. Dónde cayó uno no cambia dónde cae el siguiente.

Nadie cree que sea así. Es el punto de comparación: lo que se vería si no hubiera nada especial en ninguna calle.

## Teorema
### a. Cuadras tocadas por azar
En promedio son
$$c\left[1-\left(1-\frac1c\right)^r\right]$$
### b. Una cuenta corta
Con muchas cuadras, es casi
$$c\left(1-e^{-r/c}\right)$$

## Demostración
**El plan.** Se mira una sola cuadra y se calcula la probabilidad de que se salve de todos los robos. Después se suman todas.

### 1. Una cuadra se salva de un robo
Que le toque tiene probabilidad $\frac1c$. Que no, $1-\frac1c$.
:::cuenta Con 200 cuadras
$1-\frac1{200}=0.995$.
:::
### 2. Se salva de todos
Los robos son independientes, así que se multiplica $r$ veces:
:::anota
$$\left(\n{1}{1-\frac1c}\right)^{\n{2}{r}}$$
1 abajo | se salva de uno
2 arriba | una vez por robo
:::
:::usa independencia ficha
La probabilidad de que pasen varias cosas independientes es el producto.
:::
:::cuenta Con 100 robos
$0.995^{100}=0.606$. Seis de cada diez cuadras quedan limpias.
:::
### 3. Todas las cuadras
La probabilidad de tener al menos uno es lo que falta para 1. Se suma sobre las $c$ cuadras. **Queda probado (a).**
:::usa esperanza ficha
El promedio de una suma es la suma de los promedios, aunque las cuadras no sean independientes entre sí.
:::
:::cuenta En el distrito
$200\cdot(1-0.606)=78.8$ cuadras.
:::
### 4. La cuenta corta
Cuando $c$ es grande, $\left(1-\frac1c\right)^c$ se acerca a $e^{-1}$. Elevado a $\frac rc$ queda $e^{-r/c}$. **Queda probado (b).**
:::cuenta En el distrito
$200\cdot(1-e^{-0.5})=78.7$.
:::

## Un ejemplo resuelto
En los datos, los 100 robos cayeron en 50 cuadras de las 200:

:::anota
$$\n{1}{\frac{78.8}{200}}-\n{2}{\frac{50}{200}}=39.4-25=14.4\text{ puntos}$$
1 arriba | lo que daría el azar
2 abajo | lo que se vio
:::
**Hay concentración, y es menor de lo que parece.** Decir "todos los robos ocurren en la cuarta parte de las cuadras" suena enorme. El azar solo ya los pondría en el 39 %.

**Un caso real.** En Nueva York, la cuarta parte de los delitos de un año ocurrió en el 1.2 % de los tramos de calle. Repartidos al azar, habría hecho falta el 14.8 %. La concentración que queda es de 13.6 puntos. Los homicidios, en cambio, eran tan pocos que casi no se distinguían del azar.

**Mientras menos hechos, más engaña.** Con 5 homicidios en 200 cuadras, todos ocurren en el 2.5 % de ellas, pase lo que pase.

## Problemas
### Cuadras tocadas
Hay 50 cuadras y 20 robos repartidos al azar. ¿En cuántas cuadras cae al menos uno, en promedio?
:::respuesta 16.6 0.2
Correcto.
:::
:::si 20
Eso sería si ninguna cuadra repitiera.
:::
:::si 33.4
Esas son las que se salvan.
:::
:::pista
$50\cdot(1-0.98^{20})$.
:::
:::solución
$$50\cdot(1-0.668)=16.6$$
:::
### Concentración de Chicago
En Chicago, el 25 % de los delitos ocurrió en el 2.7 % de los tramos de calle. Al azar habría hecho falta el 18.3 %. ¿Cuántos puntos de concentración quedan?
:::respuesta 15.6
Correcto.
:::
:::si 22.3
Restaste 2.7 de 25. Se compara con lo que daría el azar.
:::
:::si 6.8
Dividiste. Aquí se usan puntos.
:::
:::pista
$18.3-2.7$.
:::
:::solución
$$18.3-2.7=15.6$$
:::
### Cuadras sin robos
En 100 cuadras hubo 200 robos al azar. ¿Qué porcentaje de las cuadras no tuvo ninguno?
:::respuesta 13.4 0.3
Correcto. Con dos robos por cuadra en promedio, aún hay cuadras limpias.
:::
:::si 0
Que alcance para dos por cuadra no quiere decir que se repartan parejo.
:::
:::si 86.6
Esas son las que tuvieron al menos uno.
:::
:::pista
$0.99^{200}$.
:::
:::solución
$$0.99^{200}=0.134$$
:::
### Patrullaje del año siguiente
Se eligen las 10 cuadras con más robos de este año y se patrullan. Al año siguiente bajan a la mitad. ¿Se debe al patrullaje?
:::opciones
- No se sabe: parte de esas cuadras estaba arriba por suerte y habría bajado sola :: Correcto. Se comparan con otras cuadras altas elegidas por sorteo que no se patrullaron.
- Sí, bajaron a la mitad :: Eligiendo a las más altas, algo siempre baja.
- No, porque los robos se fueron a otras cuadras :: Podría pasar, y aquí no hay ningún dato sobre las otras.
:::
:::pista
¿Por qué estaban esas cuadras en la lista?
:::
:::solución
La primera. Es la [[regresion-media|regresión a la media]]. Elegirlas con varios años de datos ayuda.
:::

## Cuándo no vale
- **Cuadras de distinto largo.** Una avenida de un kilómetro recibe más por ser larga. Se reparte según los metros, o según la gente que pasa.
- **Solo denuncias.** Si en unas calles se denuncia menos, el mapa enseña denuncias. Lo discute [[victimizacion|victimización]].
- **Direcciones mal anotadas.** Muchos partes ponen la comisaría o la esquina más conocida, y aparece un punto caliente que no existe.
- **Decir que nada importa.** Que el azar explique una parte no quita que el resto sea real y útil para patrullar.

## En R
```r
tocadas <- function(c, r) c * (1 - (1 - 1 / c)^r)
round(c(tocadas(200, 100), tocadas(50, 20), 200 * (1 - exp(-0.5))), 1)     # 78.8 16.6 78.7
set.seed(1)
round(mean(replicate(5000, length(unique(sample(200, 100, replace = TRUE))))), 1)   # 78.9
100 * 0.99^200                                                             # 13.39797
```

## Para el informe
:::anota
"Los 100 robos del año ocurrieron en {1:50 de las 200 cuadras (25 %)}. {2:Repartidos al azar habrían caído en 79 (39 %)}. {3:La concentración que no explica el azar es de 14 puntos}."
1 arriba | lo que se vio
2 abajo | la comparación
3 abajo | lo que se puede aprovechar
:::

## Dónde leerlo
- <a href="https://crim.sas.upenn.edu/sites/default/files/CrimeConcentration2_0.pdf" target="_blank" rel="noreferrer">Universidad de Pensilvania, concentración del delito dentro de las ciudades</a>, abierto, en inglés. La comparación con el azar, en Nueva York, Chicago y Filadelfia.
- <a href="https://par.nsf.gov/servlets/purl/10098451" target="_blank" rel="noreferrer">Medición de la concentración con pocos hechos</a>, abierto, en inglés y más técnico. Cuánto se exagera cuando hay más lugares que delitos.

## Explícalo sin mirar
1. Por qué 50 robos no tocan 50 cuadras.
1. Con qué se compara la concentración que se ve.
1. Por qué engaña más cuando hay pocos hechos.
1. Qué pasa al año siguiente con las cuadras más altas.
:::modelo Por qué 50 robos no tocan 50 cuadras.
Cada robo cae en cualquier cuadra, también en una donde ya hubo otro.
- Unas cuantas reciben dos o tres.
- Esos robos repetidos no agregan cuadras nuevas.
- Por eso las cuadras tocadas son menos que los robos.
falta | Que esto pasa sin que ninguna cuadra sea más peligrosa.
:::
