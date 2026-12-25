---
en: public expenditure tracking survey
simbolos: []
alias: [rastreo del gasto, seguimiento del gasto público, encuesta de seguimiento del gasto, fugas de dinero, desvío de fondos, el dinero no llega, PETS, public expenditure tracking survey, leakage]
preguntas: ["¿Cuánto del presupuesto llega a la escuela?", "¿En qué paso se pierde el dinero?"]
respuesta: "Se compara lo que salió del ministerio con lo que cada escuela anotó que recibió. La parte que falta en cada paso dice dónde buscar."
formula: |
  $$\text{llega}=\frac{\n{1}{\text{lo que el centro recibió}}}{\n{2}{\text{lo que le tocaba}}}$$
  1 arriba | según los libros del propio centro
  2 abajo | según la regla de reparto
  lee | la parte que llega es lo recibido entre lo que tocaba.
figura: rastreo-gasto
confunde:
  - [verificar-registros, "Allí se comprueba si un número es cierto. Aquí se sigue el mismo dinero de un registro al siguiente."]
  - [cobertura, "**\"El presupuesto se ejecutó al 98 %, así que el dinero llegó.\"** Es falso. Ejecutar es que salió de la cuenta. La otra ficha mira a cuántas personas llega un programa. Esta, a cuántos soles."]
---
## La idea
En Uganda el gasto en educación subía y la matrícula no. En 1996 se visitaron 250 escuelas y se comparó lo que el gobierno había enviado con lo que cada una tenía anotado. **Había llegado el 13 %**, en promedio, entre 1991 y 1995. La mayoría de las escuelas no recibió casi nada.

Después el gobierno empezó a publicar cada envío en los diarios y en la radio, y pidió a las escuelas mostrar lo recibido. En 1999 llegaba más del 90 %.

El **rastreo del gasto** (*public expenditure tracking survey*) sigue estos pasos:

1. **Dibujar la ruta.** Ministerio, región, distrito, escuela. Quién decide en cada tramo y con qué regla.
2. **Elegir un fondo con regla clara.** Tantos soles por alumno. Sin regla no se sabe cuánto debía llegar.
3. **Sortear centros** y visitar también las oficinas por donde pasa.
4. **Copiar los registros de cada nivel** para el mismo periodo.
5. **Comparar tramo por tramo.**

**Lo que falta no siempre se robó.** Pudo gastarse en otra cosa, llegar tarde, llegar en útiles y no en dinero, o no quedar anotado. El rastreo dice en qué tramo mirar. El porqué se pregunta después.

## Un ejemplo resuelto
Un fondo de mantenimiento, en miles de soles y con cifras inventadas:

| Nivel | Recibe | Entrega al siguiente | Pasa |
|:--|--:|--:|--:|
| Ministerio | | 1000 | |
| Región | 1000 | 900 | 90 % |
| Distrito | 900 | 450 | 50 % |
| Escuelas | 450 | | |

:::anota
$$\n{1}{0.9}\cdot\n{2}{0.5}=0.45$$
1 arriba | lo que pasa de la región
2 abajo | lo que pasa del distrito
:::
Llega el 45 %. De los 550 que faltan, 450 se quedan en el distrito. Se visitan los distritos, y aparece que la mitad usó el dinero para pagar vigilantes. No es un robo, y las escuelas siguen sin mantenimiento. La salida es otra: una partida para vigilancia.

**Mira también cómo se reparte.** Un promedio de 45 % puede ser la mitad de las escuelas con todo y la otra mitad con nada. En Uganda recibían menos las más pequeñas y las de familias más pobres.

## Problemas
### Parte que llega
Pasa el 80 % del ministerio a las regiones y el 60 % de las regiones a los centros. De cada 100 soles, ¿cuántos llegan?
:::respuesta 48
Correcto.
:::
:::si 40
Restaste 20 y 40 de 100. El segundo tramo pierde el 40 % de 80, no de 100.
:::
:::si 70
Promediaste los dos tramos. Se multiplican.
:::
:::pista
A la región llegan 80. ¿Cuánto es el 60 % de 80?
:::
:::solución
$100\cdot0.8\cdot0.6=48$.
:::
### Lo que le tocaba
La regla es 50 soles por alumno. Una escuela tiene 240 alumnos y anotó 9000 soles recibidos. ¿Qué proporción llegó?
:::respuesta 0.75
Correcto.
:::
:::si 0.25
Esa es la parte que falta.
:::
:::si 1.3333
Dividiste al revés: lo que tocaba entre lo recibido.
:::
:::pista
Le tocaban 240 por 50.
:::
:::solución
$9000/(240\cdot50)=9000/12000=0.75$.
:::
### Falta en los libros
Una escuela no anotó ningún ingreso, y el distrito tiene un recibo firmado por la directora. ¿Qué haces?
:::opciones
- Preguntar a la directora, ver el recibo y buscar en qué se gastó :: Correcto. Puede haber llegado en materiales, puede faltar el registro o puede no ser su firma.
- Anotar que se robaron el dinero :: Todavía no se sabe, y es una acusación.
- Dejarla fuera de la muestra :: Los centros sin registros suelen ser los que tienen más problemas.
:::
:::pista
Hay dos registros que no coinciden. ¿Quién puede aclararlo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **No hay una regla de reparto.** Si el distrito decide a su criterio, no existe "lo que tocaba".
- **Los centros sin libros** no son iguales a los demás. Se informa cuántos fueron.
- **Que llegue no quiere decir que sirva.** El dinero completo puede no cambiar cuánto se aprende.
- **Es información sensible.** Se protege a quien habla, y se acuerda antes qué se hará si aparece un delito.

## Para el informe
:::anota
"De cada 100 soles del fondo, {1:llegan 45 a las escuelas}. {2:El 82 % de lo que falta se queda en el distrito}. {3:En los distritos visitados se usó sobre todo para vigilancia}, que no tiene partida propia."
1 arriba | una cifra que cualquiera entiende
2 abajo | el tramo donde actuar
3 abajo | la explicación, comprobada en la visita
:::

## Dónde leerlo
- Reinikka y Svensson, <a href="https://openknowledge.worldbank.org/server/api/core/bitstreams/fb988345-4827-5e83-83d8-f810178e0319/content" target="_blank" rel="noreferrer">estudio de Uganda</a>, en inglés. Cuenta cómo se hizo y qué escuelas recibían menos.
