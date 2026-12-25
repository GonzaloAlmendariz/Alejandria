---
en: what works, rural electrification
simbolos: ["D", "c"]
alias: [electrificación rural, luz eléctrica, llegada de la luz, rural electrification, efecto por hogar conectado]
preguntas: ["¿La luz eléctrica cambia el trabajo en el campo?", "¿Cómo paso del efecto en el distrito al efecto en el hogar?"]
respuesta: "Con la llegada de la luz, más mujeres rurales trabajaron por un ingreso. El estudio miró distritos enteros: el cambio en cada hogar conectado es mayor."
formula: |
  $$\text{cambio por conectado}=\frac{\n{1}{D}}{\n{2}{c}}$$
  1 arriba | cambio promedio en el distrito
  2 abajo | parte de hogares conectados
  lee | el cambio en cada hogar conectado es el cambio promedio del distrito, dividido entre la parte de hogares que se conectó.
figura: peru-electricidad
confunde:
  - [ofrecido, "**\"El distrito mejoró 1 punto, así que cada hogar mejoró 1 punto.\"** Es falso. En ese promedio también están los hogares que siguen sin luz. Esa ficha trata la misma cuenta con personas."]
  - [derrames, "Si la luz también ayuda a los hogares no conectados, esta división exagera."]
---
## La idea
Una obra llega a un distrito, y no a todas sus casas. **El efecto promedio del distrito mezcla a quienes se conectaron con quienes no.**

Entre 2007 y 2010 se terminaron 567 proyectos de electrificación en 412 distritos rurales del Perú. Un estudio comparó esos distritos con otros que todavía no tenían obra, antes y después:

- **Mujeres:** la parte que trabaja subió 1.3 puntos.
- **Hombres:** tener dos empleos bajó 1.3 puntos.
- **Siguiendo a las mismas personas,** los ingresos de las mujeres subieron cerca de 35 % y el trabajo agrícola bajó unos 4 puntos. Ahí la muestra es más chica.

Una explicación posible es el tiempo. Con luz se cocina, se lava y se cose a otras horas, y eso deja lugar para un negocio. El estudio no la pudo comprobar.

**Lo que el estudio no sabía.** Los datos no decían qué hogares se conectaron. En la cuenta, $D$ es el cambio en el distrito y $c$ la parte conectada.

## Un ejemplo resuelto
El empleo de las mujeres subió 1.3 puntos en el distrito. Supón que se conectó el 40 % de los hogares. Esa última cifra es inventada.
:::anota
$$\frac{\n{1}{1.3}}{\n{2}{0.40}}=\n{3}{3.25}$$
1 arriba | puntos, en todo el distrito
2 abajo | cuatro de cada diez hogares
3 arriba | puntos en los conectados
:::
Son 3.25 puntos en los hogares con luz.

**Esto supone que los demás no cambiaron.** Si abre un molino eléctrico, también le sirve al vecino sin conexión. En ese caso no se divide y se reporta el efecto del distrito.

## Problemas
### Efecto en los conectados
Las horas de estudio suben 6 minutos al día en promedio en un distrito donde se conectó el 30 % de los hogares. ¿Cuántos minutos suben en los conectados, si los demás no cambian?
:::respuesta 20
Correcto.
:::
:::si 1.8
Multiplicaste. El efecto en los conectados es mayor que el promedio.
:::
:::si 6
Es el promedio de todo el distrito.
:::
:::pista
6 entre 0.30.
:::
:::solución
$6/0.30=20$.
:::
### Meta para el distrito
Cada hogar que se conecta gana 90 soles más al mes. Se conectará el 60 % de los hogares. ¿Cuánto subirá el ingreso promedio del distrito?
:::respuesta 54
Correcto.
:::
:::si 150
Dividiste. Eso va del distrito al hogar.
:::
:::si 90
Es lo que gana un hogar conectado.
:::
:::pista
Los no conectados no suben.
:::
:::solución
$90\cdot0.60=54$.
:::
### Obra a quienes ya crecían
Las obras de luz se hicieron primero en los distritos con más comercio. Un informe compara esos distritos con los demás, solo después de la obra. ¿Qué problema tiene?
:::opciones
- Los elegidos ya eran distintos antes de la obra :: Correcto. Hace falta ver también el antes, o distritos que recibirán la obra después.
- La muestra es de distritos y no de hogares :: Eso se puede manejar. El problema mayor es otro.
- La luz tarda en llegar :: Puede pasar, y no explica una diferencia que ya existía.
:::
:::pista
¿Eran iguales antes?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Si la obra también beneficia a los no conectados,** no se divide.
- **La asignación no fue por sorteo.** Se supone que sin luz esos distritos habrían cambiado igual que los demás.
- **Tener el poste cerca no es estar conectado.** La conexión interna suele costar, y no todos la pagan.

## Para el informe
:::anota
"En los distritos con obra, {1:el empleo de las mujeres subió 1.3 puntos}. Es {2:un promedio de todos los hogares}, con luz y sin ella. {3:No sabemos quiénes se conectaron}."
1 arriba | el efecto medido
2 abajo | de quién es ese número
3 abajo | lo que falta
:::

## Dónde leerlo
- Dasso y Fernandez, <a href="https://link.springer.com/content/pdf/10.1186/s40175-015-0028-4.pdf" target="_blank" rel="noreferrer">The effects of electrification on employment in rural Peru</a>, en inglés, abierto.
