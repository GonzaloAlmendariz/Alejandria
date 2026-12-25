---
en: local indicators of spatial association, LISA, hot spots
simbolos: ["I_i"]
alias: [zonas calientes, puntos calientes, hot spots, LISA, Moran local, conglomerado espacial, clúster espacial, Getis-Ord, focos]
preguntas: ["¿En qué parte del mapa está el problema?", "¿Es una zona caliente o es casualidad?"]
respuesta: "Se busca qué lugares altos están rodeados de lugares altos. Como se hace una prueba por distrito, muchos salen marcados por azar y hay que corregirlo."
formula: |
  $$I_i=\n{1}{z_i}\cdot\n{2}{\tilde z_i}$$
  1 abajo | cuánto se aparta el lugar
  2 abajo | cuánto se apartan sus vecinos
  lee | el índice local de un lugar es su distancia al promedio por la distancia promedio de sus vecinos.
confunde:
  - [distritos-chicos, "Una tasa muy alta en un distrito de 300 personas no es una zona caliente. Suele ser un caso suelto. Aquí se exige que los vecinos también sean altos."]
---
## La idea
El [[moran|índice de Moran]] dice si hay patrón en todo el mapa. Para saber dónde, se mira cada producto por separado. Cada lugar cae en uno de cuatro tipos:

| Lugar | Vecinos | Tipo | Qué puede ser |
|:--|:--|:--|:--|
| Alto | altos | zona caliente | un problema de la zona entera |
| Bajo | bajos | zona fría | algo que funciona, o casos que no se registran |
| Alto | bajos | raro | algo propio de ese lugar, o un error |
| Bajo | altos | raro | un distrito que se salva, o que no reporta |

**Los raros son los más útiles.** Un distrito con poca anemia rodeado de anemia puede enseñar algo. También puede ser un registro mal llenado. Vale una visita.

**Una prueba por distrito.** Se deja fijo el valor del lugar y se barajan los demás. Si se hace en 1890 distritos con el corte de 5 %, unos 95 salen marcados aunque no haya ningún patrón. Por eso se usa un corte más estricto, o se controla la parte de falsos entre los marcados: [[muchas|comparaciones múltiples]].

## Un ejemplo resuelto
Cinco distritos inventados, con la tasa menos el promedio y el promedio de sus vecinos:

| Distrito | $z_i$ | $\tilde z_i$ | $I_i$ | Tipo |
|:--|--:|--:|--:|:--|
| A | 8 | 6 | 48 | alto con altos |
| B | 5 | 7 | 35 | alto con altos |
| C | −6 | −4 | 24 | bajo con bajos |
| D | 9 | −3 | −27 | alto con bajos |
| E | −1 | 0.5 | −0.5 | nada especial |

A y B forman una zona caliente, y ahí conviene una acción conjunta. D es otro caso: su problema es propio. Llevarle el mismo plan que a A sería perder dinero.

El signo de $I_i$ no distingue a A de C: los dos son positivos. Hay que mirar también el signo de $z_i$.

## Problemas
### Marcados por azar
Un mapa tiene 400 zonas sin ningún patrón. Se prueba cada una con un corte de 5 %. ¿Cuántas salen marcadas en promedio?
:::respuesta 20
Correcto.
:::
:::si 0
Sin patrón, cada prueba se equivoca 5 % de las veces.
:::
:::pista
$400\cdot0.05$.
:::
:::solución
$400\cdot0.05=20$. Y como las zonas vecinas comparten datos, las falsas suelen salir juntas y parecen un foco.
:::
### Distrito bajo entre altos
Un distrito reporta 2 % de violencia familiar y sus vecinos, 30 %. ¿Qué se hace primero?
:::opciones
- Revisar cómo registra los casos :: Correcto. Una diferencia así suele venir del registro: no hay comisaría, o la gente denuncia en el distrito de al lado.
- Copiar su programa en los vecinos :: Antes hay que saber si el 2 % es real.
- Quitarlo del mapa :: Es el dato más informativo que hay.
:::
:::pista
¿Qué tiene que pasar para que un caso llegue a la cifra?
:::
:::solución
Si el registro está bien, entonces sí vale estudiar qué hace distinto.
:::
### Mapa de focos con cantidades
Un mapa de focos se hace con el número de robos, sin dividir entre la población. ¿Qué va a mostrar?
:::opciones
- Los lugares con más gente :: Correcto. El centro sale marcado porque ahí hay más personas, no porque el riesgo sea mayor.
- El riesgo de cada zona :: Haría falta dividir entre las personas que pasan por ahí.
- Lo mismo que con tasas :: Solo si todas las zonas tuvieran la misma gente.
:::
:::pista
¿Dónde hay más robos si todos corren el mismo riesgo?
:::
:::solución
Para poner patrullas puede servir la cantidad. Para hablar de riesgo, la tasa, y en el centro se divide entre los que circulan, no entre los que viven ahí.
:::

## Cuándo no vale
- **Si ya se sospechaba del lugar** porque alguien vio varios casos juntos, la prueba no sirve con esos mismos casos. Se comprueba con datos nuevos.
- **Si hay una tendencia general,** los extremos del mapa salen marcados. Primero se quita la tendencia.
- **El borde del foco no es exacto.** Un distrito marcado y su vecino sin marcar pueden ser casi iguales.
- **"Interesante" es mejor palabra que "significativo"** para estos mapas. Señalan dónde ir a mirar.

## En R
```r
z <- c(8, 5, -6, 9, -1); v <- c(6, 7, -4, -3, .5)
data.frame(z, v, I = z * v, tipo = paste(ifelse(z > 0, "alto", "bajo"), ifelse(v > 0, "altos", "bajos")))
400 * .05; 1890 * .05                                                    # 20 y 94.5
```
Con un mapa: `spdep::localmoran_perm(mapa$tasa, pesos)`, y después `p.adjust(p, "fdr")`.

## Para el informe
"Hay una zona de 14 distritos con anemia alta y vecinos con anemia alta. Se hizo una prueba por distrito y se corrigió para que no más de 5 % de los marcados sean falsos. El mapa señala dónde investigar, no la causa."

## Dónde leerlo
<a href="https://r-spatial.org/book/15-Measures.html" target="_blank" rel="noreferrer">Spatial Data Science, capítulo 15</a>, de Pebesma y Bivand, en inglés: medidas locales y cuántas zonas quedan después de cada corrección.
