---
en: household travel survey, trip rate
simbolos: []
alias: [encuesta de movilidad, encuesta origen destino, viajes diarios, viajes por persona, tasa de viajes, travel survey, transporte público, diario de viajes]
preguntas: ["¿Cuántos viajes hace la gente al día?", "¿Qué cuenta como un viaje?"]
respuesta: "Un viaje tiene un propósito, aunque use tres buses. Se cuentan los de un día y se dividen entre todas las personas, también las que no salieron."
formula: |
  $$\text{viajes por persona}=\frac{\n{1}{V}\cdot\n{2}{g}}{\n{3}{n}}$$
  1 arriba | los que contó la gente
  2 arriba | corrección por los olvidados
  3 abajo | todos, también quien no salió
  lee | los viajes contados, por la corrección, entre todas las personas entrevistadas.
figura: viajes-dia
confunde:
  - [acceso-servicios, "**\"Tomé un bus y el metro: hice dos viajes.\"** Es falso: fue un viaje con dos etapas. En la otra ficha se mide a qué distancia está un servicio. Aquí, los desplazamientos que la gente hizo de verdad."]
---
## La idea
Una ciudad quiere saber si hace falta otra línea de bus. Pregunta en las casas: **¿a dónde fue ayer, a qué hora, para qué y en qué?**

**Un viaje tiene un propósito.** Ir al trabajo es un viaje, aunque se camine al paradero, se tome un bus y después el metro. Cada medio es una **etapa.** Si en la vuelta se pasa por la panadería, son dos viajes más: a la panadería y a la casa.

**Se pregunta por un día fijo,** el de ayer o uno sorteado, y cada persona responde por sí misma. Preguntar por "un día normal" borra el médico, el trámite y la visita.

**Quien no salió también cuenta, con cero.** Es una respuesta que hay que preguntar bien: a veces se dice "no salí" para terminar antes.

**La gente olvida viajes.** En varias ciudades de Estados Unidos se puso un GPS a una parte de los hogares y se comparó. Los viajes sin reportar fueron del **10 % al 81 %**, según la ciudad y la manera de contarlos. Se olvidan sobre todo los cortos, de menos de cinco minutos. Donde se miró conductor por conductor, el 29 % olvidó al menos uno.

## Un ejemplo resuelto
Son datos inventados. Se entrevistó a 500 personas sobre el día anterior. 100 no salieron. Las demás contaron 1100 viajes. Un grupo de 60 llevó además el GPS: contó 150 viajes y el GPS vio 180.
:::anota
$$\frac{1100\cdot\n{1}{1.2}}{\n{2}{500}}=2.64$$
1 arriba | $180/150$
2 abajo | con los 100 que no salieron
:::
**Son 2.64 viajes por persona al día.** Sin corregir serían 2.2. Dividiendo solo entre los que salieron, 2.75: ese número responde otra pregunta.

En una ciudad de 200 000 personas son 528 000 viajes al día.

## Problemas
### Viajes de un día
Rosa camina al paradero, toma un bus, toma el metro y llega al trabajo. De vuelta baja en el mercado, compra y sigue en mototaxi a su casa. ¿Cuántos viajes hizo?
:::respuesta 3
Correcto. Al trabajo, al mercado y a la casa.
:::
:::si 2
Falta uno. El mercado tiene su propio propósito.
:::
:::si 5
Contaste cada medio: caminar, bus y metro de ida, y dos de vuelta. Son etapas de un viaje.
:::
:::pista
Cuenta los lugares a los que llegó a hacer algo.
:::
:::solución
Casa a trabajo, trabajo a mercado y mercado a casa: 3.
:::
### Tasa de viajes
Entre 400 entrevistados, 80 no salieron. Los demás hicieron 960 viajes. ¿Cuántos viajes por persona son?
:::respuesta 2.4
Correcto.
:::
:::si 3
Dividiste entre los 320 que salieron. El total de la ciudad incluye a quien no salió.
:::
:::si 12
Dividiste entre los 80 que no salieron.
:::
:::pista
Los 80 hicieron cero viajes y también son personas.
:::
:::solución
$$\frac{960}{400}=2.4$$
:::
### Un solo informante
Para ahorrar, la madre contesta por los cuatro de la casa. ¿Qué pasa con los viajes?
:::opciones
- Faltan, sobre todo los cortos de los demás :: Correcto. No sabe que el hijo salió a la tienda ni que el esposo hizo un trámite. En el estudio con GPS, los viajes contados por otra persona fueron de los que más faltaron.
- Nada, ella sabe a dónde fueron :: Sabe los de siempre: trabajo y colegio.
- Sobran :: Lo común es olvidar.
:::
:::pista
¿Sabes todas las paradas que hizo ayer alguien de tu casa?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Interesa cuánta gente sube a una línea.** Se cuenta en el bus o con las tarjetas. La encuesta tiene pocos casos por línea.
- **El GPS se da a quien quiere.** Los que aceptan pueden viajar distinto. La corrección se calcula por grupos.
- **El día fue raro.** Un feriado o un paro. Los días se sortean en varias semanas.
- **Se suman camiones y visitantes.** Los hogares no los cuentan. Hace falta un conteo en la calle.

## En R
```r
g <- 180 / 150
c(tasa = 1100 * g / 500, sin_corregir = 1100 / 500, los_que_salen = 1100 / 400)     # 2.64 2.20 2.75
c(ciudad = 200000 * 1100 * g / 500, problema = 960 / 400)                           # 528000.0 2.4
```

## Para el informe
:::anota
"Cada persona hizo {1:2.6 viajes el día anterior}, {2:contando a la quinta parte que no salió}. {3:Se corrigió por viajes olvidados con 60 personas que llevaron GPS: sin eso serían 2.2}."
1 arriba | por persona y por día
2 abajo | con los ceros
3 abajo | la corrección y su tamaño
:::

## Dónde leerlo
- <a href="http://caee.webhost.utexas.edu/prof/bhat/ABSTRACTS/bricka_bhat_trb2006_rev033106.pdf" target="_blank" rel="noreferrer">Bricka y Bhat (2006)</a>, abierto y en inglés. La comparación con GPS y qué viajes se olvidan.
- <a href="https://argumentos-historico.iep.org.pe/articulos/patrones-de-transporte-en-lima-metropolitana-adonde-cuanto-y-por-que-viajan-los-limenos/" target="_blank" rel="noreferrer">Patrones de transporte en Lima, IEP</a>, abierto y en español. Una encuesta de 2011 con la misma definición de viaje.
