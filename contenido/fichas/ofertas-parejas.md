---
en: variance screen for collusion
simbolos: ["s", "m"]
alias: [colusión, ofertas coordinadas, cartel, bid rigging, variance screen, coeficiente de variación de las ofertas, postores que se ponen de acuerdo]
preguntas: ["¿Cómo sé si los postores se pusieron de acuerdo?", "¿Por qué las ofertas son casi iguales?"]
respuesta: "Se mide cuánto se separan las ofertas respecto a su promedio. Cuando las empresas se ponen de acuerdo suelen salir más juntas. Es una señal, no una prueba."
formula: |
  $$\text{dispersión}=\frac{\n{1}{s}}{\n{2}{m}}$$
  1 arriba | desviación estándar de las ofertas
  2 abajo | promedio de las ofertas
  lee | la dispersión es la desviación estándar de las ofertas entre su promedio.
figura: ofertas-parejas
confunde:
  - [un-postor, "Ahí falta competencia y se nota. Aquí parece que la hay: se presentan cinco y puede que cuatro solo acompañen."]
---
## La idea
Cinco empresas calculan por separado cuánto cuesta una vereda. Compran en sitios distintos y ganan distinto. **Lo normal es que sus precios se separen.**

Si acordaron quién gana, las demás presentan ofertas "de acompañamiento": un poco más altas, para que el concurso parezca real. **Quedan muy juntas.**

Se divide la desviación entre el promedio para comparar una vereda de 50 mil soles con un puente de 5 millones. En contratos suizos de construcción, donde se conocieron los acuerdos, esta medida fue en promedio 3.7 % con cartel y 10.1 % con competencia.

## Un ejemplo resuelto
Dos concursos, en miles de soles. Datos inventados:

| | Ofertas | Promedio | Desviación | Dispersión |
|---|---|---|---|---|
| Vereda norte | 90, 98, 100, 104, 108 | 100 | 6.8 | 6.8 % |
| Vereda sur | 118, 120, 120, 121, 121 | 120 | 1.2 | 1.0 % |

En la sur:
:::anota
$$\frac{\n{1}{1.2}}{\n{2}{120}}=0.01$$
1 arriba | casi no se separan
2 abajo | y son más caras
:::
**La sur merece una revisión:** ofertas muy juntas y 20 % más caras que las de una obra parecida. Lo siguiente es ver si las mismas cinco se turnan para ganar, y si las perdedoras terminan como subcontratistas.

## Problemas
### Calcular la dispersión
Las ofertas promedian 250 mil soles y su desviación estándar es 5 mil. ¿Cuál es la dispersión, en porcentaje?
:::respuesta 2
Correcto.
:::
:::si 5
Es la desviación en miles. Falta dividir entre el promedio.
:::
:::si 50
Dividiste al revés.
:::
:::pista
La desviación, entre el promedio.
:::
:::solución
$5/250=2\,\%$.
:::
### Señales falsas
De 200 concursos, 20 tuvieron acuerdo. La regla marca 16 de esos 20 y también 18 de los 180 limpios. De los marcados, ¿qué porcentaje tuvo acuerdo? Redondea al entero.
:::respuesta 47
Correcto.
:::
:::si 80
Es la parte de los acuerdos que la regla encuentra. Se pregunta por los marcados.
:::
:::si 90
Es la parte de los limpios que no marcó.
:::
:::pista
¿Cuántos marcó en total?
:::
:::solución
$16/(16+18)=47\,\%$. Más de la mitad de los marcados está limpia, y por eso la señal no acusa.
:::
### Precios de lista
Cinco grifos ofrecen combustible y sus precios se separan 0.5 %. ¿Hay acuerdo?
:::opciones
- No se puede decir: todos compran al mismo precio :: Correcto. Con costos casi iguales, las ofertas salen juntas.
- Sí, es menos que 3.7 % :: Esa cifra es de obras en Suiza. En combustible lo normal es otro número.
- No, porque son cinco :: El número de postores no descarta un acuerdo.
:::
:::pista
¿Qué separación es normal en ese rubro?
:::
:::solución
La primera. Se compara con otros concursos de combustible, no con obras.
:::

## Cuándo no vale
- **Sin concursos parecidos para comparar.** El límite de lo normal cambia con el rubro.
- **Si el acuerdo es de algunos.** Con cuatro coordinadas y una que compite, la dispersión sube y la señal se pierde.
- **Si la conocen.** Quien sabe que se mide puede separar sus ofertas a propósito.

## Para el informe
:::anota
"En siete de los veinte concursos las ofertas se separan {1:menos de 2 %, cuando lo usual en el rubro es 7 %}. {2:Se sugiere derivarlos a la autoridad de competencia}, sin adelantar una conclusión."
1 arriba | la señal y su referencia
2 abajo | quién investiga
:::

## Dónde leerlo
- Wallimann, Imhof y Huber (2020), <a href="https://arxiv.org/pdf/2004.05629" target="_blank" rel="noreferrer">detección de carteles parciales</a>, en inglés. De ahí salen las cifras suizas.
- Abrantes-Metz y otros (2005), <a href="https://www.ftc.gov/reports/variance-screen-collusion" target="_blank" rel="noreferrer">A Variance Screen for Collusion</a>, en inglés. Al caer un cartel, el precio bajó 16 % y la dispersión creció más de 200 %. Se leyó el resumen.
