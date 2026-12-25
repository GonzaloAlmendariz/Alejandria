---
en: boundary changes, geographic codes
simbolos: ["C", "P"]
alias: [ubigeo, código de distrito, creación de distritos, límites que cambian, INEI y RENIEC, panel de distritos]
preguntas: ["Un distrito se dividió. ¿Cómo comparo con años anteriores?", "¿Por qué los códigos de distrito no coinciden entre dos bases?"]
respuesta: "Cuando un distrito se parte, se vuelven a juntar sus partes en todos los años para comparar el mismo territorio. Y el código del INEI no es el de RENIEC."
formula: |
  $$\text{tasa}=\frac{\n{1}{C_1+C_2}}{\n{2}{P_1+P_2}}$$
  1 arriba | casos de las dos partes
  2 abajo | personas de las dos partes
  lee | la tasa del territorio original es la suma de los casos de sus partes entre la suma de su gente.
figura: distritos-nuevos
confunde:
  - [unir-bases, "**\"Junté por código y casi todo cruzó, así que está bien.\"** Es falso. Un código puede existir en las dos bases y ser de otro distrito. Hay que comparar también el nombre."]
---
## La idea
Un distrito reduce su anemia de 40 a 30 % en un año. Nadie hizo nada. Lo que ocurrió es que **la zona más pobre se separó y ahora es otro distrito.**

El Perú tiene 1891 municipalidades provinciales y distritales, y cada año el Congreso discute crear más. En 2025 había más de 50 proyectos y se creó un distrito, en Loreto.

**Para comparar años se busca un territorio que no cambie:**

1. Se hace una lista de los distritos que nacieron en el periodo y de cuál salieron.
1. En los años nuevos se suman las partes otra vez.
1. Se trabaja con ese territorio en todos los años.

**La otra trampa es el código.** Cada distrito tiene un número de seis cifras, el **ubigeo.** El INEI usa uno y RENIEC, otro. El mismo número puede nombrar lugares distintos en cada uno. Al unir una encuesta con el padrón electoral hace falta una tabla de equivalencias.

## Un ejemplo resuelto
El distrito tenía 1000 niños y 400 con anemia: 40 %. Se divide. La parte que conserva el nombre queda con 600 niños y 180 casos. La nueva, con 400 niños y 220.
:::anota
$$\frac{\n{1}{180+220}}{\n{2}{600+400}}=\n{3}{40\%}$$
1 arriba | casos de las dos partes
2 abajo | niños de las dos partes
3 abajo | igual que antes
:::
El distrito "mejoró" a 30 % y el nuevo aparece con 55 %. **En el territorio no cambió nada.** Promediar los dos porcentajes daría 42.5, que tampoco es correcto porque tienen distinta población.

## Problemas
### Territorio original
Una parte tiene 50 casos entre 500 personas y la otra 90 casos entre 1500. ¿Cuál es la tasa del territorio completo, en porcentaje?
:::respuesta 7
Correcto.
:::
:::si 8
Promediaste los dos porcentajes. La segunda parte tiene el triple de gente.
:::
:::pista
Suma casos y suma personas.
:::
:::solución
$140/2000=0.07$.
:::
### Distritos en el panel
Un panel empieza con 300 distritos. En el periodo se crearon 8, todos separados de distritos del panel. ¿Cuántos territorios comparables quedan?
:::respuesta 300
Correcto.
:::
:::si 308
Son los que hay al final. Los ocho nuevos se juntan con los de origen.
:::
:::si 292
Quitaste distritos. No hace falta: se vuelven a juntar.
:::
:::pista
¿Qué se hace con cada nuevo?
:::
:::solución
Cada uno vuelve a su distrito de origen y quedan los 300 del inicio.
:::
### Cruce que parece bien
Dos bases se unen por ubigeo y cruza el 98 %. Una es del INEI y la otra de RENIEC. ¿Qué se hace?
:::opciones
- Comparar los nombres de una muestra de filas :: Correcto. Los códigos pueden existir en las dos y nombrar distritos distintos.
- Seguir, 98 % es muy bueno :: Es lo que hace peligroso este error: no avisa.
- Quitar el 2 % que no cruzó :: El problema está en el 98 % que sí cruzó.
:::
:::pista
¿Qué significa que un código exista en las dos?
:::
:::solución
La primera. Se pasa todo a un solo sistema con una tabla de equivalencias y se revisan nombres.
:::

## Cuándo no vale
- **Un distrito nuevo con partes de dos.** No tiene un origen único. Se juntan los tres en un solo territorio.
- **Distritos sin datos el primer año.** Varias fuentes siguen usando el código viejo un tiempo.
- **Si se quiere saber el efecto de dividirse.** Entonces juntar borra lo que se busca. Se sigue cada parte.

## Para el informe
:::anota
"Se compararon {1:300 territorios con los límites de 2015}. {2:Los 8 distritos creados después se sumaron a los de origen}."
1 arriba | qué se mantuvo fijo
2 abajo | qué se hizo con los nuevos
:::

## Dónde leerlo
- Gestión, <a href="https://gestion.pe/economia/a-peru-no-le-basta-tener-mas-de-1890-distritos-el-congreso-ahora-quiere-sumar-50-mas-noticia/" target="_blank" rel="noreferrer">los proyectos para crear distritos</a>, 2025.
- <a href="https://rdrr.io/github/jmcastagnetto/ubigeo/man/ubigeo_district.html" target="_blank" rel="noreferrer">Tabla de equivalencias de ubigeo</a>, con los códigos del INEI y de RENIEC, en inglés.
