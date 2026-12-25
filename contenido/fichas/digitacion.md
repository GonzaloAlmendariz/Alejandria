---
en: data entry error, double data entry
simbolos: [e, m]
alias: [error de digitación, doble digitación, doble digitacion, tasa de error por campo, captura de datos, transcripción de cuestionarios, double data entry, lectura óptica]
preguntas: ["¿Cuántos errores hay al pasar encuestas de papel?", "¿Vale la pena digitar dos veces?"]
respuesta: "Al pasar papel a la computadora se yerra poco por dato y mucho por cuestionario. Digitar dos veces baja los errores a cerca de la mitad, no a cero."
formula: |
  $$P(\text{algún error})=1-(1-\n{1}{e})^{\n{2}{m}}$$
  1 abajo | error en cada dato
  2 arriba | datos por cuestionario
  lee | la probabilidad de que un cuestionario tenga algún error es uno menos la de que todos sus datos estén bien.
figura: digitacion
confunde:
  - [reglas-base, "Las reglas atrapan lo imposible. Una edad de 43 escrita como 34 cumple todas las reglas y solo se descubre comparando con el papel."]
---
## La idea
Aunque hoy casi todo se llena en tabletas, sigue habiendo papel: fichas de atención, actas, asistencia y encuestas en zonas sin equipo.

**La tasa se mide por dato,** no por cuestionario. Una revisión de 84 estudios clínicos encontró, en promedio:

| Manera | Errores por cada 10 000 datos |
|:--|--:|
| Una persona digita | 29 |
| Dos personas digitan y se comparan | 14 |
| Copiar datos de una historia clínica | 657 |

La última no es digitar: es leer un documento desordenado, buscar el dato y resumirlo. Ahí está el problema grande.

**La doble digitación** funciona porque dos personas rara vez se equivocan igual en el mismo sitio. Donde no coinciden, se vuelve al papel. No llega a cero porque una letra que no se entiende engaña a las dos.

**Las casillas marcadas** dan muchos menos errores que los números escritos a mano. En un estudio danés, una sola digitación tuvo 3.7 errores por cada 10 000 casillas y 67 por cada 10 000 números a mano.

## Un ejemplo resuelto
Hay 500 cuestionarios de 80 datos. Con una tasa $e$ de 29 por cada 10 000 y $m=80$:
:::anota
$$\n{1}{500\cdot80}\cdot0.0029=\n{2}{116}\qquad1-0.9971^{80}=\n{3}{20.7\,\%}$$
1 abajo | datos en total
2 arriba | errores en la base
3 abajo | cuestionarios con alguno
:::

Uno de cada cinco cuestionarios lleva un error, aunque la tasa por dato sea del 0.3 %. Con doble digitación serían 56 errores. Si vale la pena depende de dónde caen: en el resultado principal, sí.

## Problemas
### Errores en una base
Se digitan 300 cuestionarios de 50 datos cada uno. La tasa es de 20 por cada 10 000. ¿Cuántos datos mal escritos se esperan?
:::respuesta 30 0.1
Correcto.
:::
:::si 0.6
Multiplicaste la tasa por los cuestionarios. Cada uno tiene 50 datos.
:::
:::pista
¿Cuántos datos hay en total?
:::
:::solución
$300\cdot50=15\,000$ datos, y $15\,000\cdot0.002=30$.
:::
### Cuestionarios con algún error
Cada dato tiene 1 % de probabilidad de quedar mal. Un cuestionario tiene 100 datos. ¿Qué porcentaje de cuestionarios tiene al menos un error?
:::respuesta 63.4 % 0.1
Correcto.
:::
:::si 100
Sumaste 1 % cien veces. En promedio hay un error por cuestionario, pero algunos tienen dos o tres y otros, ninguno.
:::
:::si 36.6
Esos son los que salen sin ningún error.
:::
:::pista
Primero, la probabilidad de que los 100 estén bien: $0.99^{100}$.
:::
:::solución
$1-0.99^{100}=1-0.366=63.4\,\%$.
:::
### Comprobación parcial
No hay dinero para digitar todo dos veces. ¿Qué conviene?
:::opciones
- Digitar dos veces una muestra al azar para medir la tasa, y todo lo del resultado principal :: Correcto. Así se conoce el error de la base y se protege lo que más importa.
- Digitar dos veces los primeros 50 cuestionarios :: Al principio hay más errores por falta de práctica. No representan al resto.
- Revisar los que se ven raros :: Encuentra lo imposible. No encuentra un 34 que era 43.
:::
:::pista
¿Cómo se estima una tasa sin revisar todo?
:::
:::solución
La muestra se sortea por digitador. Si uno tiene el triple de errores, se corrige a tiempo.
:::

## Cuándo no vale
- **La fórmula supone errores independientes.** Una persona cansada se equivoca en racimos, y entonces hay menos cuestionarios con error y más errores en cada uno.
- **Las tasas publicadas** son de estudios clínicos con personal entrenado. Las tuyas se miden.
- **En la tableta no hay digitación, pero hay error:** quien entrevista toca la opción de al lado. Eso solo se ve con el audio o al volver a entrevistar.

## En R
```r
e <- 0.0029; c(500 * 80 * e, 1 - (1 - e)^80, 1 - 0.99^100)               # 116, 0.207 y 0.634
a <- c(34, 1, 5, 2); b <- c(43, 1, 5, 2); which(a != b)                  # dónde no coinciden las dos digitaciones
```
Para comparar dos bases completas: `all.equal(a, b)` o el paquete `waldo`.

## Para el informe
"Los cuestionarios en papel se digitaron una vez. En una muestra al azar de 60, digitada de nuevo, se encontraron 18 errores por cada 10 000 datos. Las preguntas del resultado principal se digitaron dos veces."

## Dónde leerlo
<a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC10775420/" target="_blank" rel="noreferrer">La revisión de Garza y otros</a>, en inglés, reúne las tasas de error de 84 estudios según la manera de procesar los datos. El estudio danés es de <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC3320865/" target="_blank" rel="noreferrer">Paulsen y otros, 2012</a>.
