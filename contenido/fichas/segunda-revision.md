---
en: removal method, two-pass depletion
simbolos: []
alias: [método de remoción, dos pasadas, segunda pasada, errores que quedan, removal method, depletion sampling]
preguntas: ["¿Cuántos errores quedan después de revisar dos veces?", "¿Cuántas casas nos faltó empadronar?"]
respuesta: "Se revisa dos veces con el mismo cuidado, quitando lo que se encuentra. Si la segunda pasada halla mucho menos, queda poco. Con las dos cifras se calcula el total."
formula: |
  $$\hat N=\frac{\n{1}{c_1}^2}{c_1-\n{2}{c_2}}$$
  1 arriba | lo que halló la primera pasada
  2 abajo | lo que halló la segunda
  lee | el total es lo de la primera pasada al cuadrado, entre la diferencia con la segunda.
figura: segunda-revision
confunde:
  - [captura, "**\"En la segunda pasada salió poco, así que ya no queda nada.\"** Es falso como regla: depende de cuánto bajó. En la otra ficha se deja lo encontrado en su sitio y se miran los repetidos. Aquí se retira, y se mira cuánto menos aparece."]
---
## La idea
Un equipo recorre un barrio y empadrona 40 casas que faltaban en la lista. Otro equipo vuelve, con el mismo tiempo y el mismo cuidado, y encuentra 10 más.

La segunda vuelta halló la cuarta parte de la primera. Entonces la primera dejó sin ver cerca de la cuarta parte de lo que había. **Lo que baja de una pasada a otra dice qué tan bien se busca.**

**De dónde sale.** Si cada pasada halla una parte $p$ de lo que queda, la primera halla $c_1=pN$ y la segunda, $c_2=p(1-p)N$. Dividiendo una entre otra, $1-p=c_2/c_1$. Con eso se despeja $N$.

**Casi siempre se queda corta.** Lo fácil sale en la primera pasada y lo difícil se queda. En la pesca con esta técnica, varios estudios compararon con el total conocido: la cuenta daba entre 13 % y 52 % menos.

Por eso el resultado se lee como un mínimo, aunque la fórmula no lo diga.

## Un ejemplo resuelto
Son los datos inventados del barrio: 40 casas en la primera pasada y 10 en la segunda.
:::anota
$$\frac{\n{1}{40}^2}{40-\n{2}{10}}=53.3$$
1 arriba | primera pasada
2 abajo | segunda, con el mismo esfuerzo
:::
**Faltaban unas 53 casas.** Ya se empadronaron 50, así que quedarían al menos 3. Cada pasada encuentra el 75 % de lo que hay: $1-\frac{10}{40}$.

## Problemas
### Errores en una base
Una persona revisa una base y corrige 60 errores. Otra la revisa después, con el mismo cuidado, y corrige 20 más. ¿Cuántos errores había, según esta cuenta?
:::respuesta 90
Correcto. Quedarían 10.
:::
:::si 80
Son los que se encontraron. Falta lo que ninguna vio.
:::
:::si 40
Es la diferencia entre las dos.
:::
:::pista
$60^2$ entre $60-20$.
:::
:::solución
$$\frac{60^2}{60-20}=90$$
:::
### Parte que halla cada pasada
La primera pasada halló 50 y la segunda, 15. ¿Qué porcentaje de lo que queda encuentra cada pasada?
:::respuesta 70
Correcto.
:::
:::si 30
Es la parte que se le escapa.
:::
:::si 35
Es la diferencia, 50 menos 15.
:::
:::pista
15 entre 50 es lo que se escapa.
:::
:::solución
$$1-\frac{15}{50}=70\,\%$$
:::
### Segunda pasada con más gente
En la segunda pasada fueron el doble de encuestadores y encontraron casi lo mismo que en la primera. La cuenta da un total enorme. ¿Qué pasó?
:::opciones
- Las dos pasadas no son comparables :: Correcto. Con más gente se halla más, y la baja ya no mide lo que queda. Hay que repetir con el mismo equipo y el mismo tiempo.
- Falta casi todo por empadronar :: Es lo que dice la fórmula, y supone el mismo esfuerzo en las dos.
- El primer equipo trabajó mal :: Tenía la mitad de gente.
:::
:::pista
¿Qué tiene que ser igual en las dos pasadas?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **La segunda halla tanto como la primera, o más.** La cuenta se va al infinito o sale negativa. Se hace una tercera pasada.
- **Los casos no son igual de fáciles de ver.** Es lo normal, y el total sale corto.
- **La segunda persona sabe qué halló la primera.** Busca lo mismo y donde mismo.
- **Aparecen casos nuevos entre una y otra.** Se hacen el mismo día, o muy cerca.

## En R
```r
dos <- function(c1, c2) c(total = c1^2 / (c1 - c2), halla = 1 - c2 / c1)
round(dos(40, 10), 2)                       # 53.33 0.75
rbind(dos(60, 20), dos(50, 15))             # 90 0.667; 71.4 0.70
```

## Para el informe
:::anota
"{1:Dos equipos recorrieron el barrio con el mismo tiempo}. El primero halló 40 casas que faltaban y el segundo, 10. {2:Se estima que faltaban al menos 53}, {3:de las que ya se registraron 50}."
1 arriba | la condición para usar la cuenta
2 abajo | "al menos", porque se queda corta
3 abajo | lo que ya está hecho
:::

## Dónde leerlo
- <a href="https://www.fs.usda.gov/rm/boise/publications/fisheries/rmrs_2003_thompsonw001.pdf" target="_blank" rel="noreferrer">Informe del Servicio Forestal de Estados Unidos (2003)</a>, abierto y en inglés. Cuánto se queda corta la técnica al contar peces, y por qué.
- <a href="https://www.zoology.ubc.ca/~krebs/downloads/krebs_chapter_03_2017.pdf" target="_blank" rel="noreferrer">Krebs, capítulo 3</a>, abierto y en inglés. Otras cuentas que usan lo que se retira.
