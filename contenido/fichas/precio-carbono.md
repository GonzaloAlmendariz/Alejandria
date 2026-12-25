---
en: social cost of carbon
simbolos: ["t", "p", "k"]
alias: [precio social del carbono, costo social del carbono, social cost of carbon, CO2, emisiones, gases de efecto invernadero, huella de carbono]
preguntas: ["¿Cuánto vale evitar una tonelada de CO2?", "¿Cómo sumo las emisiones a la evaluación de un proyecto?"]
respuesta: "Es el daño futuro que causa emitir una tonelada más de CO2, en dinero de hoy. En el Perú se usa 30 dólares por tonelada."
formula: |
  $$\text{beneficio}=\n{1}{t}\cdot\n{2}{p}\cdot\n{3}{k}$$
  1 arriba | toneladas que se evitan
  2 abajo | dólares por tonelada
  3 arriba | tipo de cambio
  lee | el beneficio son las toneladas evitadas, por el precio de cada una, por el tipo de cambio.
figura: precio-carbono
confunde:
  - [precio-social, "**\"Es lo que alguien pagará por los bonos de carbono.\"** Es falso. Un bono tiene el precio de un mercado. Este es el daño que se evita, se venda o no."]
  - [costo-efectividad, "Divide el costo del proyecto entre las toneladas. Ese número se compara con este precio."]
---
## La idea
Un proyecto de buses eléctricos ahorra combustible y además emite menos. El daño de cada tonelada de CO2 se reparte por todo el mundo y durante siglos, así que nadie lo cobra. **Sin un precio, en la evaluación vale cero.**

El precio se calcula con modelos que siguen la cadena completa: una tonelada más, un poco más de calor, daños cada año, y todo eso traído a hoy.

**El Perú lo cambió en 2024:** pasó de 7.17 a **30 dólares por tonelada**. Los dos modelos que se usaron dieron 28 y 32.

**La tasa de descuento decide casi todo,** porque los daños están lejos. Con las tasas que esos mismos modelos traen, los valores serían 44 y 279.

En la cuenta, $t$ son las toneladas, $p$ el precio en dólares y $k$ el tipo de cambio.

## Un ejemplo resuelto
Datos inventados, salvo el precio. Unos buses eléctricos evitan 1200 toneladas al año. El dólar está a 3.70 soles.
:::anota
$$\n{1}{1200}\cdot\n{2}{30}\cdot\n{3}{3.70}=133\,200$$
1 arriba | toneladas al año
2 abajo | dólares por tonelada
3 arriba | soles por dólar
:::
Con el precio anterior serían 31 835 soles. Un informe de 2023 y uno de 2025 sobre el mismo proyecto no se pueden comparar sin mirar qué precio usaron.

## Problemas
### Valor de las emisiones evitadas
Un proyecto evita 500 toneladas al año. El precio es 30 dólares y el cambio, 3.80. ¿Cuántos soles al año son?
:::respuesta 57000
Correcto.
:::
:::si 15000
Está en dólares.
:::
:::si 13623
Usaste 7.17 dólares, el precio que se dejó en 2024.
:::
:::pista
Toneladas, por dólares, por cambio.
:::
:::solución
$500\cdot30\cdot3.80=57\,000$.
:::
### Costo por tonelada
Un programa cuesta 180 000 dólares y evita 4000 toneladas. ¿Cuántos dólares cuesta evitar cada una?
:::respuesta 45
Correcto. Es más que los 30 del precio social: solo por el clima no conviene.
:::
:::si 0.022
Dividiste al revés.
:::
:::si 1.5
Dividiste además entre 30.
:::
:::pista
Dólares entre toneladas.
:::
:::solución
$180\,000/4000=45$. Puede convenir si trae otros beneficios, como menos humo en la ciudad.
:::
### Emisiones que se mudan
Una región cierra una planta que emitía mucho, y la producción pasa a otra región con la misma tecnología. ¿Cuántas toneladas se evitaron?
:::opciones
- Ninguna, porque se emiten en otro lugar :: Correcto. El daño es el mismo venga de donde venga.
- Todas las de la planta cerrada :: Eso cuenta solo una de las dos regiones.
- La mitad, porque se reparten :: La producción completa se mudó, con las mismas emisiones.
:::
:::pista
¿Cuánto se emite en total antes y después?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si no se sabe cuánto se habría emitido sin el proyecto,** las toneladas evitadas son una suposición. Es otra vez [[con-sin|con y sin proyecto]].
- **Si se suma también el ingreso por bonos,** se puede contar dos veces lo mismo.
- **Otros gases calientan más que el CO2.** Se convierten primero a toneladas equivalentes.
- **Otros países usan precios varias veces mayores.** Se muestra el resultado con más de uno.

## Para el informe
:::anota
"El proyecto evita 1200 toneladas de CO2 al año, que valen 133 200 soles {1:con el precio social vigente de 30 dólares}. {2:El beneficio es para todo el mundo, no solo para la ciudad}."
1 arriba | precio y fuente
2 abajo | quién gana
:::

## Dónde leerlo
- MEF, <a href="https://www.mef.gob.pe/contenidos/inv_publica/docs/parametros_evaluacion_social/Precio_Social_Carbono.pdf" target="_blank" rel="noreferrer">estudio del precio social del carbono</a>. Los modelos, las tasas y el valor recomendado. Se leyó salvo el tramo final.
- MEF, octubre de 2024, <a href="https://mef.gob.pe/contenidos/inv_publica/docs/novedades/notas_informativas/2024/notas_informativas_20241014.pdf" target="_blank" rel="noreferrer">nota informativa sobre el cambio</a>. De 7.17 a 30 dólares.
