---
en: Palma ratio, quintile share ratio, percentile ratio
simbolos: []
alias: [palma, índice de palma, ratio de palma, cociente de palma, S80/S20, p90/p10, brecha entre ricos y pobres, razón de quintiles, ratio de deciles]
preguntas: ["¿Cuántas veces más tiene el 10 % más rico?", "¿Qué uso si nadie entiende el Gini?"]
respuesta: "Dividen lo que tiene un grupo rico entre lo que tiene uno pobre. Se entienden sin saber estadística, y callan lo que pasa con los demás."
formula: |
  $$\frac{\n{1}{31}}{\n{2}{14}}=\n{3}{2.2}$$
  1 arriba | % del ingreso del 10 % más rico
  2 abajo | % del ingreso del 40 % más pobre
  3 arriba | el cociente de Palma
  lee | treinta y uno dividido entre catorce da dos punto dos.
figura: cocientes-ingreso
confunde:
  - [gini, "El Gini usa a toda la población y no se deja contar en una frase. Estos cocientes se cuentan en una frase y miran solo a dos grupos."]
---
## La idea
Se ordena a las personas de la más pobre a la más rica y se forman diez grupos iguales, los **deciles**. Con eso se arman tres cocientes:

- **Palma.** Lo que recibe el 10 % más rico dividido entre lo que recibe el 40 % más pobre.
- **S80/S20.** Lo que recibe el 20 % más rico dividido entre lo que recibe el 20 % más pobre.
- **p90/p10.** El ingreso de quien está en el percentil 90 dividido entre el de quien está en el 10. No suma ingresos: compara a dos personas.

**Por qué dejar fuera al medio.** Gabriel Palma notó que la mitad del medio, los deciles 5 a 9, recibe cerca de la mitad del ingreso en países muy distintos. En 158 mediciones de 79 países, 8 de cada 10 daban entre 45 y 55 %. Lo que cambia de un país a otro es cómo se reparten la otra mitad los de arriba y los de abajo.

No es una ley. En Estados Unidos la parte de los grupos del medio bajó por décadas.

## Un ejemplo resuelto
Parte del ingreso de cada decil, con datos inventados:

| Decil | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|:--|--:|--:|--:|--:|--:|--:|--:|--:|--:|--:|
| % del ingreso | 2 | 3 | 4 | 5 | 7 | 8 | 10 | 13 | 17 | 31 |

El 40 % más pobre reúne $2+3+4+5=14$.
:::anota
$$\text{Palma}=\frac{\n{1}{31}}{\n{2}{14}}=2.2\qquad\frac{S80}{S20}=\frac{\n{3}{17+31}}{\n{4}{2+3}}=9.6$$
1 arriba | el decil 10
2 abajo | los deciles 1 a 4
3 arriba | los dos deciles de arriba
4 abajo | los dos de abajo
:::

**Cómo se lee.** El 10 % más rico recibe en total 2.2 veces lo que recibe el 40 % más pobre. Como son la cuarta parte de personas, cada uno recibe en promedio $4\times2.2$, casi 9 veces más.

El medio, los deciles 5 a 9, tiene 55 %. Es más de la mitad y ninguno de los dos cocientes lo dice.

## Problemas
### Palma de una región
En una región, el 10 % más rico recibe 36 % del ingreso y el 40 % más pobre, 12 %. ¿Cuánto vale el cociente de Palma?
:::respuesta 3
Correcto.
:::
:::si 24
Esa es la resta, en puntos. El cociente divide.
:::
:::si 12
Eso es lo que recibe en promedio una persona rica frente a una pobre: ya lleva la cuenta de que son la cuarta parte. Palma compara los totales.
:::
:::pista
Lo de arriba dividido entre lo de abajo.
:::
:::solución
$36/12=3$.
:::
### S80/S20 con quintiles
Los cinco quintiles reciben 4, 9, 14, 22 y 51 % del ingreso, de pobre a rico. ¿Cuánto vale S80/S20?
:::respuesta 12.75 0.06
Correcto.
:::
:::si 2.32
Comparaste el quintil más rico con el segundo más rico. Abajo va el más pobre.
:::
:::si 1.04
Abajo pusiste a todos los demás. Solo va el quintil más pobre.
:::
:::pista
El primer quintil es el 20 % más pobre y el último, el 20 % más rico.
:::
:::solución
$51/4=12.75$.
:::
### Una mejora que no se nota
Un programa sube los ingresos de quienes están en los deciles 5 y 6. El gasto lo pagan los deciles 7 y 8. ¿Qué pasa con el cociente de Palma?
:::opciones
- Queda igual :: Correcto. Ni el 10 % más rico ni el 40 % más pobre cambiaron. El Gini sí bajaría.
- Baja, porque hay menos desigualdad :: La hay, pero ocurre en grupos que Palma no mira.
- Sube, porque alguien pagó :: Pagaron personas que no entran en la cuenta.
:::
:::pista
¿Qué deciles entran en la fracción?
:::
:::solución
Queda igual. Si un programa apunta al medio, se mide con el Gini o con el [[theil]].
:::

## Cuándo no vale
- **Con muestras chicas,** el decil más rico depende de unos pocos hogares y el cociente salta de un año a otro.
- **p90/p10 no ve los extremos.** Si el 5 % más rico duplica su ingreso, no se mueve.
- **La encuesta suele perder a los más ricos.** El cociente sale más bajo que el real: [[ricos-encuesta]].
- **Dividir entre casi cero.** Si el grupo pobre tiene ingresos muy bajos o negativos, el cociente se dispara sin que nadie sea más rico.

## En R
```r
d <- c(2, 3, 4, 5, 7, 8, 10, 13, 17, 31)            # % del ingreso por decil
d[10] / sum(d[1:4])                                  # 2.21, Palma
sum(d[9:10]) / sum(d[1:2])                           # 9.6, S80/S20
sum(d[5:9])                                          # 55, el medio
```

## Para el informe
"El 10 % de mayores ingresos recibe 2.2 veces lo que recibe el 40 % de menores ingresos. El Gini, que mira a toda la población, se presenta en el anexo."

## Dónde leerlo
Cobham y Sumner explican <a href="https://cgdev.org/sites/default/files/it-all-about-tails-palma-measure-income-inequality_edit.pdf" target="_blank" rel="noreferrer">de dónde sale la medida de Palma</a>, con los datos de 79 países y sus límites. En inglés.
