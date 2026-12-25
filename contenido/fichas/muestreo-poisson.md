---
en: Poisson sampling, Bernoulli sampling
simbolos: ["πᵢ", "n"]
alias: [muestreo de poisson, muestreo de bernoulli, sorteo independiente, sorteo unidad por unidad, tamaño de muestra al azar, poisson sampling, bernoulli sampling]
preguntas: ["¿Cómo sorteo visitantes de una página web?", "¿Qué pasa si no sé cuántos van a salir?", "¿Cómo sorteo si la lista llega de a uno?"]
respuesta: "Es sortear cada unidad por separado, con su propia probabilidad. Se puede hacer sin tener la lista completa, pero no se sabe cuántas saldrán."
formula: |
  $$EE(n)=\sqrt{\sum_i\n{1}{\pi_i}\n{2}{(1-\pi_i)}}$$
  1 abajo | probabilidad de que salga
  2 arriba | y de que no salga
  lee | cuánto suele alejarse el tamaño de la muestra de lo que se esperaba.
figura: muestreo-poisson
confunde:
  - [poisson, "**\"Se llama así porque cuenta casos con la distribución de Poisson.\"** Es falso. Solo comparten el nombre. En la otra ficha se cuentan sucesos en un tiempo. Aquí se decide, unidad por unidad, quién entra a la muestra."]
---
## La idea
Una página quiere encuestar al 5 % de sus visitas. No tiene una lista: las visitas llegan de a una. Cuando llega una, la computadora saca un número entre 0 y 1. Si es menor que 0.05, le muestra la encuesta.

**Cada unidad tiene su sorteo.** Eso trae tres ventajas:
- No hace falta conocer la lista de antemano.
- Cada una puede tener su probabilidad: 1 para las facturas enormes, 0.01 para las chicas.
- La probabilidad de que dos salgan juntas es el producto de las suyas.

**El costo es que el tamaño varía.** Se esperan $\sum\pi_i$, y salen más o menos. Eso mete un error que no tiene que ver con lo que se mide.

**Cómo se quita.** Se divide entre lo que la muestra dice que hay, en vez de confiar en el tamaño esperado:
:::anota
$$\hat t=\n{1}{N}\cdot\frac{\sum_{\mathcal S}y_i/\pi_i}{\n{2}{\sum_{\mathcal S}1/\pi_i}}$$
1 abajo | las que hay de verdad
2 abajo | las que la muestra dice que hay
:::
Es un [[razon|cociente]], y si salieron de más, se corrige solo.

## Un ejemplo resuelto
Son datos inventados. En un mercado hay 100 puestos, y todos venden 50 soles por hora. El total es 5000. Se sortea cada uno con probabilidad 0.2.
:::anota
$$E(n)=20\qquad EE(n)=\sqrt{\n{1}{100}\cdot0.2\cdot0.8}=4$$
1 abajo | todos con la misma probabilidad
:::
Salieron 24. Cada uno, dividido entre 0.2, aporta 250:

| Cálculo | Total |
|:--|--:|
| Suma de $y_i/\pi_i$ | 6000 |
| Con el cociente | 5000 |

**Todos venden igual, y la primera cuenta falla por 1000 soles.** Solo porque salieron 4 de más. El cociente acierta.

## Problemas
### Variación del tamaño
Hay 400 expedientes y cada uno se sortea con probabilidad 0.1. ¿Cuál es el error estándar del tamaño de la muestra?
:::respuesta 6
Correcto.
:::
:::si 36
Esa es la varianza. Falta la raíz.
:::
:::si 40
Ese es el tamaño esperado.
:::
:::pista
$400\cdot0.1\cdot0.9$.
:::
:::solución
$$\sqrt{36}=6$$
Casi siempre saldrán entre 28 y 52.
:::
### Más respuestas de las esperadas
Una página tuvo 4000 visitas y mostró la encuesta al 5 %. Salieron 230 en vez de 200, y 92 dijeron que encontraron lo que buscaban. ¿Cuántas visitas lo encontraron?
:::opciones
- 1600, el 40 % de 4000 :: Correcto. El porcentaje sale de las 230 y se lleva al número real de visitas.
- 1840, 92 entre 0.05 :: Esa cuenta supone que salieron 200. Arrastra las 30 de más.
- No se puede saber, porque la muestra salió mal :: Salieron más por azar. Se corrige con el número de visitas.
:::
:::pista
¿Qué parte de las 230 dijo que sí?
:::
:::solución
$$4000\cdot\frac{92}{230}=1600$$
:::

## Cuándo no vale
- **El presupuesto es fijo.** Si solo se pueden pagar 200 entrevistas, un tamaño que varía es un problema. Se sortea con tamaño fijo.
- **La población es chica.** Con 20 unidades y probabilidad 0.1, una de cada ocho veces no sale ninguna.
- **La misma persona entra varias veces.** Se sortean visitas, no personas. Quien entra diez veces tiene más opciones: ve [[puntos|encuestas en lugares]].
- **No todos contestan.** Contestar también es como un sorteo por persona, pero con probabilidades que nadie conoce. De ahí salen los ajustes por [[no-responde|falta de respuesta]].

## En R
```r
N <- 100; p <- .2; c(esperado = N * p, EE = sqrt(N * p * (1 - p)))        # 20 4
set.seed(5); y <- rep(50, N)
t <- replicate(10000, { s <- runif(N) < p; c(directa = sum(y[s] / p), cociente = N * mean(y[s])) })
round(apply(t, 1, sd), -2)                                              # 1000 y 0
round(.9^20, 2)                                                         # 0.12: que no salga ninguna
```

## Para el informe
:::anota
"Se invitó {1:al 5 % de las visitas, elegidas al azar por el sistema}. Contestaron 230. Los totales se estimaron {2:con el número real de visitas}, por lo que {3:no dependen del tamaño obtenido}."
1 arriba | un sorteo por visita
2 abajo | el cociente
3 abajo | por qué no importa que salieran más
:::

## Dónde leerlo
- <a href="https://arxiv.org/pdf/1612.04965" target="_blank" rel="noreferrer">Tillé y Wilhelm (2016)</a>, abierto y en inglés. El sorteo por separado y los demás diseños, con las razones para elegir uno.
- @lohr(6.4), la suma de cada dato entre su probabilidad.
