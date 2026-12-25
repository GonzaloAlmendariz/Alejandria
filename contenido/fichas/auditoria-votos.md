---
en: risk-limiting audit, ballot polling
simbolos: []
alias: [auditoría de votos, auditoría que limita el riesgo, risk-limiting audit, bravo, revisión de cédulas, comprobar una elección]
preguntas: ["¿Cómo se comprueba una elección sin contar todos los votos de nuevo?", "¿Cuántas cédulas hay que revisar?"]
respuesta: "Se sacan cédulas de papel al azar, una por una, hasta que la muestra convenza de que ganó quien se anunció. Si no convence, se cuentan todas."
formula: |
  $$T=\n{1}{(2s)}^{\n{2}{g}}\cdot\n{3}{(2-2s)}^{\n{4}{p}}$$
  1 abajo | sube con cada voto del ganador
  2 arriba | votos del ganador en la muestra
  3 abajo | baja con cada voto del otro
  4 arriba | votos del otro
  lee | la evidencia es dos veces la parte anunciada, tantas veces como votos del ganador, por lo que baja con cada voto del otro.
figura: auditoria-votos
confunde:
  - [conteo-rapido, "**\"Revisar una muestra es adelantar el resultado.\"** Es falso: aquí el resultado ya se anunció, y se revisa si el conteo se equivocó de ganador. En la otra ficha se sortean mesas la misma noche para estimar los votos."]
---
## La idea
Las máquinas o las personas ya contaron, y se anunció un ganador. ¿Se equivocaron? Contar todo de nuevo es caro. Una muestra puede bastar, si se decide bien cuándo parar.

**La cuenta es una carrera.** $s$ es la parte de los votos que se anunció para el ganador. La evidencia $T$ empieza en 1. Cada cédula suya la multiplica por $2s$, que es más de 1. Cada cédula del otro la multiplica por $2-2s$, que es menos de 1.

- **Si $T$ llega a 10, se para.** Si en realidad hubiera ganado el otro, eso pasaría como mucho 10 veces en 100. Ese 10 % es el límite de riesgo.
- **Si baja demasiado, se cuentan todas.** También cuando la muestra ya va siendo tan grande que da lo mismo.

**Depende de la ventaja.** Con 60 % de los votos hacen falta unas 120 cédulas. Con 55 %, unas 480. Con 52 %, unas 3860. No importa si votaron diez mil o diez millones.

**La misma lógica sirve fuera de una elección:** ¿los expedientes en papel respaldan lo que dice el sistema?

## Un ejemplo resuelto
Son datos inventados. Se anunció que ganó Ana, con 60 % contra 40 %. Cada voto suyo multiplica por 1.2, y cada voto del otro, por 0.8. En las primeras 50 cédulas, 30 son de Ana y 20 del otro.
:::anota
$$\n{1}{1.2}^{30}\cdot\n{2}{0.8}^{20}\approx2.7$$
1 arriba | dos veces 0.60
2 abajo | dos veces 0.40
:::
**Todavía no alcanza:** hace falta llegar a 10. La muestra dice 60 %, igual que lo anunciado, y aun así con 50 cédulas pudo ser casualidad. Se siguen sacando.

## Problemas
### Cinco cédulas
Se anunció 60 %. Salen 4 votos del ganador y 1 del otro. ¿Cuánto vale $T$? Usa dos decimales.
:::respuesta 1.66 ±0.01
Correcto.
:::
:::si 2.07
Falta multiplicar por el voto del otro.
:::
:::si 5.6
Sumaste los multiplicadores. Van multiplicados.
:::
:::pista
$1.2$ cuatro veces y $0.8$ una.
:::
:::solución
$$1.2^4\cdot0.8=1.66$$
:::
### Multiplicador del otro
Se anunció que el ganador tuvo 55 % de los votos. ¿Por cuánto se multiplica $T$ con cada voto del otro?
:::respuesta 0.9
Correcto.
:::
:::si 0.45
Es la parte del otro. Falta multiplicar por dos.
:::
:::si 1.1
Es el multiplicador de un voto del ganador.
:::
:::pista
Dos menos dos veces 0.55.
:::
:::solución
$$2-2\cdot0.55=0.9$$
:::
### Cédulas que ya no están
Antes de sacar la muestra se descubre que tres cajas estuvieron abiertas una noche. ¿Qué se hace?
:::opciones
- Aclarar primero si el papel es de fiar :: Correcto. La muestra compara el anuncio con el papel. Si el papel pudo cambiar, confirmar que coinciden no prueba nada.
- Sacar la muestra de las demás cajas :: Quedan fuera votos que podrían decidir. Cada cédula debe poder salir.
- Sacar una muestra más grande :: El tamaño no arregla un papel alterado.
:::
:::pista
¿Con qué se está comparando?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **No hay papel.** Sin una cédula que la persona haya podido ver, no hay con qué comparar.
- **Se para cuando conviene.** La regla se escribe antes. Aquí se puede mirar a cada paso porque el límite ya lo toma en cuenta.
- **La ventaja es mínima.** La muestra crece tanto que se cuentan todas.
- **Hay más de dos candidatos.** Se compara al ganador con cada uno, y la revisión termina cuando los supera a todos.

## En R
```r
evidencia <- function(s, g, p) (2 * s)^g * (2 - 2 * s)^p
round(c(evidencia(.6, 30, 20), evidencia(.6, 4, 1), 1.2^4), 2)       # 2.74 1.66 2.07
esperadas <- function(s, r = .10) (log(1 / r) + log(2 * s) / 2) / (s * log(2 * s) + (1 - s) * log(2 - 2 * s))
round(esperadas(.60))                                               # 119
```

## Para el informe
:::anota
"Se revisaron {1:cédulas sorteadas de una en una, con una regla escrita antes}. {2:La evidencia llegó a 10 en la cédula 131}. {3:Si el resultado anunciado fuera falso, esto ocurriría como mucho 10 veces en 100}."
1 arriba | sin decidir sobre la marcha
2 abajo | cuándo se paró
3 abajo | qué promete, y qué no
:::

## Dónde leerlo
- <a href="https://www.stat.berkeley.edu/~stark/Preprints/gentle12.pdf" target="_blank" rel="noreferrer">Lindeman y Stark (2012)</a>, abierto y en inglés. El procedimiento paso a paso. Deja un margen de un punto en lo anunciado, y por eso pide más cédulas que la fórmula de esta ficha.
