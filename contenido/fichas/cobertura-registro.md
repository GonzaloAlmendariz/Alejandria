---
en: coverage of an administrative register
simbolos: [L]
alias: [cobertura de un registro, padrón desactualizado, subcobertura, sobrecobertura, overcoverage, undercoverage, datos administrativos, calidad de un registro administrativo, gente que ya no vive ahí]
preguntas: ["¿Puedo contar a la gente con un padrón?", "¿Qué reviso antes de usar un registro?"]
respuesta: "Un padrón tiene nombres de más, como quien se mudó, y le falta gente. Se mide cada cosa con una visita pequeña y se corrige el total."
formula: |
  $$\hat N=\frac{\n{1}{L}\,(1-\n{2}{s})}{\n{3}{c}}$$
  1 arriba | nombres en el padrón
  2 abajo | parte que sobra
  3 abajo | parte de la gente que sí figura
  lee | los nombres del padrón menos los que sobran, divididos entre la parte de la gente que figura.
figura: cobertura-registro
confunde:
  - [marco, "**\"El total del padrón coincide con el censo, así que está bien.\"** Es falso. Los que sobran pueden tapar a los que faltan. En la otra ficha el padrón sirve para sortear. Aquí, para contar."]
---
## La idea
Un padrón municipal tiene 52 000 nombres. ¿Hay 52 000 habitantes?

**Sobran nombres.** Gente que murió, que se mudó o que está dos veces. Darse de baja no le sirve a nadie, así que casi nadie lo hace.

**Falta gente.** Recién llegados, recién nacidos, quien no hizo el trámite.

**Los dos errores se tapan.** Si sobran 5000 y faltan 5000, el total es perfecto. Pero faltan niños y sobran ancianos, y un programa escolar hecho con esa lista se queda corto.

**Se mide con dos visitas pequeñas:**
1. **Del padrón a la calle.** Se sortean nombres y se los busca. Los que ya no están dan lo que sobra.
1. **De la calle al padrón.** Se sortean viviendas y se busca a sus habitantes en el padrón. Los que no figuran dan lo que falta.

**Otra pista: las señales de vida.** Si en dos años alguien no fue a una posta, no matriculó a nadie ni pagó un servicio, quizá ya no está. Varios países usan esas señales para sus censos hechos con registros.

## Un ejemplo resuelto
Son datos inventados. De 500 nombres sorteados, 40 ya no viven ahí: $s=0.08$. De 600 personas halladas en sus casas, 540 figuran: $c=0.90$.
:::anota
$$\hat N=\frac{52\,000\cdot\n{1}{0.92}}{\n{2}{0.90}}=53\,156$$
1 arriba | los que sí viven ahí
2 abajo | figuran nueve de cada diez
:::
**El total solo sube 2 %.** Parece que el padrón está bien. Pero tiene 4160 nombres que sobran y le faltan unas 5300 personas.

**Se mira por edad.** Si entre los menores de 5 figura el 70 %, el número de vacunas que se pide con el padrón deja a tres de cada diez sin la suya.

## Problemas
### Habitantes según un padrón
Un padrón tiene 20 000 nombres. Una visita muestra que el 10 % ya no vive ahí. Otra, que figura el 80 % de los habitantes. ¿Cuántos habitantes hay?
:::respuesta 22500
Correcto.
:::
:::si 25000
Agregaste a los que faltan. Falta quitar a los que ya no viven ahí.
:::
:::si 18000
Quitaste a los que sobran. Falta agregar a los que no figuran.
:::
:::si 14400
Multiplicaste por 0.80. Si figuran ocho de cada diez, el total es mayor.
:::
:::pista
18 000 nombres son correctos, y esos son el 80 % de la gente.
:::
:::solución
$$\frac{20\,000\cdot0.90}{0.80}=22\,500$$
:::
### Fecha de alta
Un registro muestra que miles de personas llegaron al país el mismo año. ¿Qué se revisa primero?
:::opciones
- Si ese año se creó el registro o cambió el sistema :: Correcto. En Estonia, muchos figuraban como llegados en 1994 o 1995, y otras fuentes mostraron que esa cifra era demasiado alta.
- Qué pasó en el país ese año :: Puede haber una causa real. Antes se descarta que sea la fecha del trámite.
- Nada, es un registro oficial :: Un registro anota trámites, y la fecha puede ser la del trámite.
:::
:::pista
¿Qué fecha guarda el sistema?
:::
:::solución
La primera.
:::
### Propósito del registro
Un seguro da un bono por cada afiliado menor de edad. ¿Qué error es más probable en ese padrón?
:::opciones
- Que sobren niños :: Correcto. Hay un motivo para inscribir y ninguno para dar de baja.
- Que falten niños :: Pasaría si inscribirse costara dinero.
- Que no haya error, porque hay dinero de por medio :: El dinero es la razón para que haya error.
:::
:::pista
¿Quién gana si el nombre se queda?
:::
:::solución
La primera. Antes de usar un registro se pregunta para qué se hizo y qué gana cada uno al figurar.
:::

## Cuándo no vale
- **El cruce de nombres falla.** Alguien figura como "Yeni" y se lo busca como "Jenny". Parece que falta y no es cierto. Ve [[enlazar-registros|enlace de registros]].
- **No se encontró a la persona en casa.** Estar de viaje no es haberse mudado. Se pregunta a los vecinos.
- **La definición es otra.** El padrón cuenta a quien tiene su documento ahí. La encuesta, a quien vive ahí.
- **Los errores cambian por zona.** Un solo factor para todo el distrito esconde que un barrio está al día y otro no.

## En R
```r
hab <- function(L, s, c) L * (1 - s) / c
round(c(ejemplo = hab(52000, 40/500, 540/600), sobran = 52000 * .08, faltan = hab(52000, .08, .90) * .10))    # 53156 4160 5316
hab(20000, .10, .80)                    # 22500
```

## Para el informe
:::anota
"El padrón tiene 52 000 nombres. Según {1:dos verificaciones en campo, el 8 % ya no reside y el 10 % de los residentes no figura}. {2:El total cambia poco}, pero {3:entre los menores de 5 años falta el 30 %}."
1 arriba | las dos direcciones
2 abajo | se compensan
3 abajo | lo que afecta al programa
:::

## Dónde leerlo
- <a href="https://amar.org.ir/Portals/2/Files/census/3_Guidelines_QualityOfAdminData_ECECESSTAT20214_WEB.pdf" target="_blank" rel="noreferrer">Guía de Naciones Unidas para Europa sobre registros en los censos (2021)</a>, abierta y en inglés. Qué revisar en cada etapa, con casos por país.
