---
en: point sampling, area estimation
simbolos: [A, p]
alias: [superficie por puntos, puntos en un mapa, estimación de área, área de bosque, dot grid, dot sampling, point sampling, area estimation]
preguntas: ["¿Cuántas hectáreas de bosque hay?", "¿Puedo sumar los pixeles de un mapa?"]
respuesta: "Se sortean puntos sobre el terreno y se mira qué hay en cada uno. La parte que cae en bosque es la parte de la superficie con bosque."
formula: |
  $$\text{superficie}=\n{1}{A}\cdot\n{2}{\hat p}$$
  1 arriba | área total, conocida
  2 abajo | parte de los puntos que cayó ahí
  lee | el área total por la parte de los puntos que cayó en lo que se busca.
figura: superficie-puntos
confunde:
  - [medir-parcela, "**\"Para medir una superficie hay que dibujar su borde.\"** Es falso: contar puntos basta para el total, y da su error. En la otra ficha se mide una chacra, con GPS o cinta. Aquí, cuánto hay de algo en toda una región."]
---
## La idea
¿Cuántas hectáreas de una provincia son bosque? Dibujar cada mancha toma meses. **Se sortean 400 puntos, se abre la imagen de satélite en cada uno y se anota qué hay.**

Si 100 cayeron en bosque, el bosque es la cuarta parte. Es una encuesta donde los puntos contestan.

**¿Y un mapa que ya viene clasificado?** Un programa pinta cada pixel de bosque o no bosque, y se pueden sumar. **Esa suma no trae margen de error y suele estar corrida:** si el programa confunde matorral con bosque más veces de las que confunde bosque con matorral, sobra bosque.

**Lo que se hace es usar los dos.** El mapa sirve para repartir los puntos: más donde hay duda. La superficie se calcula con los puntos, revisados por una persona.

**Los puntos también pueden ir en cuadrícula,** con un inicio al azar. Cubren mejor el terreno.

## Un ejemplo resuelto
Son datos inventados. La provincia mide 500 km². De 400 puntos, 100 caen en bosque:
:::anota
$$500\cdot\n{1}{\frac{100}{400}}=125\text{ km}^2$$
1 abajo | un cuarto de los puntos
:::
**El error estándar** es el de cualquier proporción, por el área:
$$500\cdot\sqrt{\frac{0.25\cdot0.75}{400}}=10.8\text{ km}^2$$
**Hay 125 km² de bosque, con un margen de 21.** Un mapa que sumara 160 km² quedaría fuera de ese margen.

## Problemas
### Superficie de cultivos
Un distrito mide 200 km². De 300 puntos sorteados, 60 caen en cultivos. ¿Cuántos km² hay de cultivos?
:::respuesta 40
Correcto.
:::
:::si 20
Es el porcentaje. Falta llevarlo a los 200 km².
:::
:::si 60
Son los puntos.
:::
:::pista
$60/300$ del distrito.
:::
:::solución
$$200\cdot\frac{60}{300}=40$$
:::
### Puntos que no se ven
En 30 de los 300 puntos había nubes. ¿Qué se hace?
:::opciones
- Buscar una imagen de otra fecha para esos puntos :: Correcto. Si no hay, se informan como "sin dato". Quitarlos supone que ahí hay lo mismo que en el resto.
- Quitarlos y seguir :: Hay más nubes sobre el bosque de altura. Se perdería bosque.
- Contarlos como "no es cultivo" :: Baja el resultado sin haber mirado.
:::
:::pista
¿Las nubes caen en cualquier parte?
:::
:::solución
La primera.
:::
### Algo muy escaso
Se busca minería ilegal, que ocupa cerca del 0.1 % de una región. ¿Sirven 400 puntos al azar?
:::opciones
- No, lo más probable es que ninguno caiga ahí :: Correcto. Se usa un mapa para marcar zonas sospechosas y se ponen más puntos en ellas, con sus pesos.
- Sí, 400 siempre alcanzan :: Alcanzan para algo que ocupa la cuarta parte.
- Sí, si van en cuadrícula :: Tampoco caería ninguno, casi siempre.
:::
:::pista
¿Cuántos puntos se esperan ahí?
:::
:::solución
La primera. Se esperan 0.4 puntos.
:::

## Cuándo no vale
- **Interesa dónde está, además de cuánto.** Los puntos dan el total. Para ubicarlo hace falta el mapa.
- **La imagen es vieja.** Se anota la fecha de cada una.
- **El punto cae en el borde.** Se fija una regla antes: por ejemplo, lo que hay justo debajo del punto.
- **Dos personas ven cosas distintas.** Una parte de los puntos la revisan las dos, y se informa cuánto coinciden.

## En R
```r
A <- 500; p <- 100 / 400
c(area = A * p, ee = round(A * sqrt(p * (1 - p) / 400), 1))      # 125.0 10.8
c(200 * 60 / 300, 400 * .001)                                    # 40.0 0.4
```

## Para el informe
:::anota
"El bosque ocupa {1:125 km², con un margen de 21}. {2:Se calculó con 400 puntos sorteados e imágenes de 2025}. {3:El mapa de colores sirve para ubicarlo, y sus pixeles suman otra cifra}."
1 arriba | con su error
2 abajo | de dónde salió
3 abajo | por qué no coinciden
:::

## Dónde leerlo
- <a href="https://ntrs.nasa.gov/api/citations/20250004331/downloads/Olofsson_CRS_2nd_ed.pdf" target="_blank" rel="noreferrer">Olofsson (2025), NASA</a>, abierto y en inglés. Por qué no se suman los pixeles.
- <a href="https://fao.org/fileadmin/templates/rap/files/meetings/2014/140217_EM_1-1_Dot_Sampling_Method_for_Area_Estimation.pdf" target="_blank" rel="noreferrer">Una presentación de la FAO sobre puntos</a>, abierta y en inglés. En Tailandia, 999 puntos dieron 9.5 millones de hectáreas de arroz. La cifra oficial era 10.4.
