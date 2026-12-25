---
en: municipal registry data
simbolos: []
alias: [renamu, registro nacional de municipalidades, datos de municipalidades, porcentaje de municipios, encuesta a alcaldes]
preguntas: ["¿Cuántas municipalidades recogen la basura todos los días?", "¿Es lo mismo la mitad de los distritos que la mitad de la gente?"]
respuesta: "Es la información que cada municipalidad del Perú da sobre sí misma, una vez al año. Cuenta municipalidades, y para hablar de personas hay que ponderar."
formula: |
  $$\frac{\n{1}{\sum_iN_i\,x_i}}{\n{2}{\sum_iN_i}}$$
  1 arriba | gente de las municipalidades que sí lo tienen
  2 abajo | toda la gente
  lee | la parte de la población que vive donde sí hay el servicio.
figura: registro-municipal
confunde:
  - [encuesta-empresas, "**\"El 40 % de los distritos tiene el servicio, así que lo recibe el 40 % de la gente.\"** Es falso: la mayoría de distritos es chica. En la otra ficha se eligen empresas según su tamaño. Aquí están todas las municipalidades, y el tamaño entra al leer el resultado."]
---
## La idea
El Registro Nacional de Municipalidades, RENAMU, pregunta cada año a todas por su personal, equipos, planes y servicios: basura, serenazgo, áreas verdes, programas sociales. En 2022 se dirigió a 4733: 196 provinciales, 1678 distritales y 2859 de centros poblados.

Son todas, así que no hay error de muestreo. **Hay otros dos problemas.**

**Quién contesta.** Llena el formulario la propia municipalidad, en papel o por internet. El alcalde puede encargarlo a un trabajador. "¿Tiene plan de seguridad ciudadana?" puede contestarse que sí con un documento de hace seis años en un cajón. **Dice lo que la municipalidad informa, y nadie fue a comprobarlo.**

**Qué se cuenta.** Un distrito de 400 personas y San Juan de Lurigancho, con más de un millón, son una fila cada uno. El porcentaje de municipalidades habla de gestión. El porcentaje de personas habla de alcance. Se calcula pesando cada una por su población.

**Cuando faltan respuestas** se informan los dos extremos: qué porcentaje sería si todas las que faltan dijeran que no, y si todas dijeran que sí.

## Un ejemplo resuelto
Son datos inventados. Tres distritos tienen 90 000, 8000 y 2000 habitantes. Solo el primero recoge la basura todos los días.
:::anota
$$\frac13=\n{1}{33\,\%}\qquad\frac{90\,000}{100\,000}=\n{2}{90\,\%}$$
1 abajo | de las municipalidades
2 abajo | de la gente
:::
**Las dos cifras son ciertas.** "La mayoría de los distritos no recoge la basura a diario" y "la mayoría de la gente vive donde sí se recoge" no se contradicen.

## Problemas
### Gente con el servicio
Cuatro distritos tienen 40, 30, 20 y 10 mil habitantes. Los dos primeros tienen serenazgo. ¿Qué porcentaje de la gente vive donde hay serenazgo?
:::respuesta 70
Correcto.
:::
:::si 50
Ese es el porcentaje de distritos.
:::
:::si 35
Dividiste entre 2. Se suma la gente de los dos.
:::
:::pista
70 mil de 100 mil.
:::
:::solución
$$\frac{40+30}{100}=70\,\%$$
:::
### El mínimo seguro
De 1874 municipalidades contestaron 1780, y 1200 dijeron tener un plan contra desastres. ¿Qué porcentaje lo tiene, como mínimo, entre todas?
:::respuesta 64 0.1
Correcto. Supone que ninguna de las 94 que faltan lo tiene.
:::
:::si 67.4
Ese es el porcentaje entre las que contestaron.
:::
:::si 69
Ese es el máximo: supone que las 94 que faltan sí lo tienen.
:::
:::pista
1200 entre 1874.
:::
:::solución
$$\frac{1200}{1874}=64\,\%$$
El máximo es $1294/1874=69\,\%$. El valor real está entre los dos, si nadie contestó mal.
:::
### Plan que aumentó
El porcentaje de municipalidades con plan de gestión de residuos subió de 40 % a 75 % en un año. Ese año, tenerlo era requisito para recibir fondos. ¿Qué se dice?
:::opciones
- Que más municipalidades informan tenerlo, y que hay que ver algunos planes :: Correcto. El requisito empuja a escribir el plan, y también a decir que existe.
- Que la gestión de la basura mejoró :: El plan es un papel. La basura se mira en la calle.
- Que los datos son falsos :: No se sabe. Se comprueba con una muestra.
:::
:::pista
¿Qué ganaba la municipalidad al contestar que sí?
:::
:::solución
La primera. Se sortean 30 municipalidades y se les pide el documento: [[verificar-registros|verificación de registros]].
:::

## Cuándo no vale
- **Para saber si el servicio es bueno.** Dice que existe, según quien lo da.
- **Para el gasto.** Se usa el registro de presupuesto del Ministerio de Economía.
- **Para comparar años sin mirar el formulario.** Cambian las preguntas y los periodos de referencia.
- **Con centros poblados mezclados.** Tienen otro formulario. Casi siempre se trabaja con las 1874 provinciales y distritales.

## En R
```r
N <- c(90000, 8000, 2000); x <- c(1, 0, 0)
round(100 * c(municipios = mean(x), personas = weighted.mean(x, N)))       # 33 90
round(100 * c(minimo = 1200, contestaron = 1200, maximo = 1294) / c(1874, 1780, 1874), 1)   # 64.0 67.4 69.1
```

## Para el informe
:::anota
"Según {1:lo que declararon las municipalidades}, {2:el 64 % tiene un plan}. {3:En esos distritos vive el 88 % de la población}."
1 arriba | es un dato propio, sin comprobar
2 abajo | cuenta municipalidades
3 abajo | cuenta personas
:::

## Dónde leerlo
- <a href="https://www.inei.gob.pe/media/archivos/renamu2022/FichaTecnica_RENAMU2022.pdf" target="_blank" rel="noreferrer">INEI, ficha técnica del RENAMU 2022</a>, abierta. Cuántas municipalidades, quién contesta y los temas.
