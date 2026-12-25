---
en: area frame agricultural survey, weighted segment estimator
simbolos: [w, y, s, S]
alias: [encuesta agropecuaria, marco de áreas, segmento de terreno, ENA, chacras, productores, parcelas, area frame, weighted segment]
preguntas: ["¿Cómo sorteo productores si no hay lista?", "¿Qué hago si una chacra se sale del segmento?", "¿Qué es la ENA?"]
respuesta: "Es una encuesta que sortea pedazos de terreno en un mapa y entrevista a quienes los trabajan. A cada productor se lo cuenta según la tierra que cayó adentro."
formula: |
  $$\hat Y=\sum\n{1}{w}\cdot\n{2}{y}\cdot\frac{\n{3}{s}}{\n{4}{S}}$$
  1 abajo | peso del segmento
  2 arriba | lo que tiene el productor en total
  3 arriba | su tierra dentro del segmento
  4 abajo | toda su tierra
  lee | se suma lo de cada productor, por la parte de su tierra que está en el segmento y por el peso.
figura: encuesta-agropecuaria
confunde:
  - [mapa-celdas, "**\"Está en el segmento sorteado, así que lo cuento completo.\"** Es falso. Un productor con tierra en cinco segmentos tiene cinco maneras de salir y se contaría de más. En la otra ficha la celda se usa para llegar a viviendas, que están en un solo lugar."]
---
## La idea
Las listas de productores se quedan viejas pronto. La tierra no se mueve. Por eso se sortea la tierra:

1. Un mapa de la superficie agrícola se parte en **segmentos** de tamaño parecido, y se agrupan según qué se cultiva.
1. Se sortean segmentos.
1. En cada uno se busca a **todos** los que trabajan alguna parcela dentro.

**El problema de las chacras partidas.** Un productor tiene 10 hectáreas y solo 2 están en el segmento. Lo que sembró en esas 2 se cuenta directo. Pero sus vacas, sus tractores o sus deudas no están "dentro" de ningún segmento.

**La salida.** Se pregunta por el total, y se cuenta la quinta parte. Si se sortearan todos los segmentos, sus partes sumarían uno, y cada productor quedaría contado una vez.

**La ENA** del INEI trabaja así con los productores: en 2024 fueron 9214 segmentos y unas 56 000 parcelas, con resultados por departamento. Las empresas agropecuarias van aparte, con una lista. Las comunidades campesinas y nativas, como tales, no están incluidas.

## Un ejemplo resuelto
Son datos inventados. En un segmento de peso 50 trabajan tres productores:

| | Tierra dentro | Tierra total | Vacas en total | Lo que se cuenta |
|:--|--:|--:|--:|--:|
| Aurelio | 2 ha | 10 ha | 20 | 4 |
| Benita | 3 ha | 3 ha | 5 | 5 |
| Cirilo | 1 ha | 4 ha | 8 | 2 |

:::anota
$$50\cdot(\n{1}{4}+\n{2}{5}+2)=550$$
1 abajo | $20\cdot\tfrac2{10}$
2 arriba | toda su tierra está dentro
:::
**Ese segmento aporta 550 vacas al total.** Contándolas completas serían $50\cdot33=1650$, tres veces más.

## Problemas
### Aporte de un productor
Un segmento tiene peso 80. Un productor tiene 5 de sus 20 hectáreas ahí, y 12 ovejas. ¿Cuántas ovejas aporta al total estimado?
:::respuesta 240
Correcto.
:::
:::si 960
Contaste las 12 completas. Tres cuartas partes de su tierra están en otros segmentos, por donde también pudo salir.
:::
:::si 3
Falta el peso: el segmento representa a 80.
:::
:::pista
Le toca la cuarta parte.
:::
:::solución
$$80\cdot12\cdot\frac5{20}=240$$
:::
### Productor que vive lejos
En el segmento hay una parcela sembrada y nadie cerca. Los vecinos dicen que su dueño vive en la ciudad. ¿Qué haces?
:::opciones
- Averiguo cómo ubicarlo y lo entrevisto donde esté :: Correcto. Se sorteó la tierra, y quien la trabaja entra aunque viva lejos.
- La salto, porque no hay a quién entrevistar :: Faltarían siempre los mismos: los que viven en la ciudad, que pueden tener más tierra.
- Entrevisto a la vecina sobre su propia chacra :: Si está dentro del segmento, ya le tocaba. Si no, no se sorteó.
:::
:::pista
¿Qué se sorteó: casas o tierra?
:::
:::solución
La primera. La parcela visible se dibuja y se mide aunque el dueño no aparezca.
:::

## Cuándo no vale
- **Para cultivos raros** el marco de áreas rinde poco. Pocos segmentos los tienen. Se agrega una lista de esos productores. Ve [[marco-doble|marco doble]].
- **Los muy grandes** mueven el total según salgan o no. Van en una lista y se visita a todos. Ve [[encuesta-empresas|encuestas a empresas]].
- **Si $S$ está mal declarada,** la parte también. Ve [[medir-parcela|medición de parcelas]].
- **Quien cría animales sin tierra** no sale en un marco de tierra.
- **Una visita al año** depende de la memoria. Lo que se cosecha de a pocos, como la yuca, se recuerda mal.

## En R
```r
seg <- data.frame(dentro = c(2, 3, 1), total = c(10, 3, 4), vacas = c(20, 5, 8))
parte <- with(seg, dentro / total)
c(ponderado = 50 * sum(seg$vacas * parte), completo = 50 * sum(seg$vacas))     # 550 1650
80 * 12 * 5 / 20                                                               # 240
```

## Para el informe
:::anota
"La muestra es de {1:segmentos de terreno, con todos los productores que los trabajan}. {2:El ganado de cada uno se asignó según la parte de su tierra dentro del segmento}."
1 arriba | qué se sorteó
2 abajo | cómo se evitó contar de más
:::

## Dónde leerlo
- <a href="https://proyectos.inei.gob.pe/iinei/srienaho/Descarga/DocumentosMetodologicos/2024-62/03_FICHA_TECNICA_ENA_2024.pdf" target="_blank" rel="noreferrer">INEI, ficha técnica de la ENA 2024</a>, abierta y en español. Marco, tamaño y niveles de inferencia.
- @lohr(5.2) trata los conglomerados completos, que aquí son los segmentos.
