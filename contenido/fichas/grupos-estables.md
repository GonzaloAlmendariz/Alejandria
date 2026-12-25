---
en: cluster stability
simbolos: ["J"]
alias: [estabilidad de los grupos, cluster stability, validación de segmentos, índice de Jaccard, Jaccard index, clusterboot, reproducibilidad de segmentos]
preguntas: ["¿Los segmentos saldrían igual con otra muestra?", "¿Cómo sé si un grupo es confiable?"]
respuesta: "Se repite el análisis con muestras sacadas de la misma base. Un grupo que vuelve a aparecer con casi la misma gente es confiable. Uno que se deshace, no."
formula: |
  $$J=\frac{\n{1}{84}}{\n{2}{126}}=0.67$$
  1 arriba | personas que están en los dos
  2 abajo | personas que están en alguno
  lee | ochenta y cuatro entre ciento veintiséis: cero punto seis siete.
figura: grupos-estables
confunde:
  - [cuantos-grupos, "Esa ficha compara cuántos grupos pedir dentro de una base. Esta pregunta si el resultado se repite."]
  - [boot-no, "Se remuestrea igual, con otro fin. Aquí no se busca un margen de error, sino si el mismo grupo reaparece."]
---
## La idea
Un estudio encuentra cinco tipos de votante. Otro equipo repite la encuesta un mes después y encuentra otros cinco. **Si los grupos cambian con la muestra, describían el azar.**

No hace falta otra encuesta para saberlo. Se saca una muestra con repetición de la misma base, se agrupa de nuevo, y se mira si cada grupo reaparece. Se hace 50 o 100 veces.

**Para comparar dos grupos** se usa el índice de Jaccard: las personas que están en los dos, entre las que están en alguno. Va de 0 a 1.

| Jaccard promedio | Lectura |
|:--|:--|
| Más de 0.85 | El grupo es muy estable |
| De 0.60 a 0.85 | Existe algo, con bordes borrosos |
| Menos de 0.60 | No conviene informarlo como un segmento |

Son guías prácticas, no leyes.

**Se mira cada grupo por separado.** Es común que dos segmentos sean firmes y un tercero junte a los que sobran. Se puede informar así.

## Un ejemplo resuelto
El segmento "vecinos organizados" tenía 100 personas. En una repetición, el grupo más parecido tiene 110, y 84 son las mismas. Son datos inventados.

:::anota
$$\n{1}{100+110-84}=126\qquad\frac{84}{126}=0.67$$
1 arriba | las 84 se contaron dos veces
:::

En 50 repeticiones, los tres segmentos promediaron 0.91, 0.67 y 0.38. **El primero es sólido.** El segundo existe, aunque cuesta decir dónde empieza. El tercero se deshace: en el informe se une a otro o se presenta como "los demás".

**Tres pruebas más,** baratas y muy útiles:
- Cambiar la semilla. Si con otra semilla cambian los grupos, ya hay un problema.
- Quitar una pregunta y ver si todo se mueve.
- Partir la base en dos mitades y agrupar cada una.

## Problemas
### Jaccard de dos grupos
Un grupo tiene 60 personas. Al repetir, el más parecido tiene 50, y 44 están en los dos. ¿Cuánto vale el índice de Jaccard?
:::respuesta 0.667 0.004
Correcto.
:::
:::si 0.733
Dividiste entre las 60 del primer grupo.
:::
:::si 0.4
Dividiste entre 110, con las 44 contadas dos veces.
:::
:::pista
En alguno de los dos hay $60+50-44$.
:::
:::solución
$44/66=0.667$.
:::
### El tamaño no alcanza
En dos corridas, un segmento tiene 200 personas. En común hay solo 100. ¿Cuánto vale Jaccard?
:::respuesta 0.333 0.004
Correcto. El tamaño se repitió y la gente no.
:::
:::si 0.5
Dividiste entre 200. En alguno de los dos hay 300.
:::
:::si 1
Los tamaños son iguales, pero no son las mismas personas.
:::
:::pista
$100/(200+200-100)$.
:::
:::solución
$100/300=0.33$. Que los porcentajes de cada segmento se repitan no demuestra que los segmentos sean los mismos.
:::
### Otra semilla
Con la semilla 1 salen cuatro segmentos, y con la semilla 2, otros cuatro bastante distintos. ¿Qué se hace primero?
:::opciones
- Pedir muchos puntos de partida y quedarse con el de menor variación dentro :: Correcto. K medias puede quedar atrapado en una mala solución.
- Elegir la semilla que da los segmentos más fáciles de contar :: Sería escoger el resultado.
- Informar los cuatro primeros, porque se hicieron antes :: El orden no los hace mejores.
:::
:::pista
En R, ¿para qué sirve `nstart`?
:::
:::solución
Con `nstart = 50` se prueban 50 inicios. Si todavía cambian, los datos no tienen esos cuatro grupos.
:::

## Cuándo no vale
- **Estable no es útil.** Dividir por sexo es perfectamente estable y puede no servir para nada.
- **Estable no es natural.** Un corte por la mitad de una nube sin grupos también puede repetirse siempre.
- **Con conglomerados** se remuestrean las manzanas enteras, no las personas.
- **Con más grupos,** la estabilidad suele bajar. No se comparan soluciones de 3 y de 8 solo por eso.

## En R
```r
jaccard <- function(a, b) length(intersect(a, b)) / length(union(a, b))
jaccard(1:100, 17:126)                     # 84 en común: 0.667
# fpc::clusterboot(base, B = 100, clustermethod = kmeansCBI, k = 3)$bootmean
```

## Para el informe
"La estabilidad se evaluó con 100 repeticiones. Dos de los tres segmentos reaparecen con casi las mismas personas (Jaccard de 0.91 y 0.67). El tercero no, y se presenta como grupo residual."

## Dónde leerlo
Dolnicar, Grün y Leisch dedican buena parte de <a href="https://link.springer.com/chapter/10.1007/978-981-10-8818-6_7" target="_blank" rel="noreferrer">su capítulo sobre extracción de segmentos</a> a distinguir los que existen, los que se construyen y se repiten, y los que no se repiten. Acceso abierto, en inglés.
