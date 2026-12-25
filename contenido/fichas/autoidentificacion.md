---
en: ethnic self-identification
simbolos: [A, L]
alias: [autoidentificación étnica, pertenencia étnica, lengua materna, pueblos indígenas, afroperuano, quechua, ethnicity, enfoque intercultural]
preguntas: ["¿Cómo pregunto por la identidad étnica?", "¿Por qué los porcentajes de población indígena no coinciden?", "¿Uso la lengua o la autoidentificación?"]
respuesta: "Es la respuesta de cada persona a cómo se considera según sus costumbres y antepasados. Da un porcentaje distinto que la lengua materna, y ninguno reemplaza al otro."
formula: |
  $$\n{1}{A\cup L}=\n{2}{A}+\n{3}{L}-\n{4}{A\cap L}$$
  1 abajo | cumplen al menos uno de los dos
  2 arriba | se autoidentifican
  3 abajo | tienen lengua materna indígena
  4 arriba | las dos cosas, que se contaron dos veces
  lee | quienes cumplen un criterio, más quienes cumplen el otro, menos quienes cumplen los dos.
figura: autoidentificacion
confunde:
  - [validez, "**\"Una de las dos cifras tiene que estar mal.\"** Es falso. Responden preguntas distintas. La lengua dice qué se habló en la infancia y la autoidentificación, cómo se ve la persona hoy. El error es usar una y llamarla con el nombre de la otra."]
---
## La idea
El censo peruano de 2017 preguntó a quienes tenían 12 años o más cómo se consideran **según sus costumbres y sus antepasados**. Un 24.9 % se identificó con un pueblo de los Andes, 0.9 % con uno de la Amazonía y 3.6 % como afroperuano.

De quienes se identificaron con un pueblo andino, **el 42.9 % aprendió a hablar en castellano**. Contar por la lengua los deja fuera.

**La misma encuesta, tres respuestas.** Un estudio con la [[enaho|ENAHO]] de 2012, en personas de 14 años o más:

| Pregunta | Indígena |
|:--|--:|
| ¿Es parte de un pueblo indígena? | 16.5 % |
| Lengua materna | 19.2 % |
| Costumbres y antepasados: quechua, aimara o amazónico | 28 % |

Son las mismas personas, el mismo día. Lo que cambia es la pregunta. "Indígena" es una palabra que mucha gente quechua no usa para sí misma.

**Cómo se pregunta.** La persona contesta por sí misma. Se leen todas las opciones, y quien entrevista **no decide por el aspecto, la ropa ni el apellido**. Se pregunta la lengua aparte.

## Un ejemplo resuelto
De esa encuesta se sabe que 28 % cumple por antepasados y 19.2 % por lengua. ¿Cuántos cumplen al menos uno?
:::anota
$$\n{1}{28}\ \le\ A\cup L\ \le\ \n{2}{28+19.2=47.2}$$
1 abajo | si todos los de la lengua también se identifican
2 arriba | si nadie cumple las dos cosas
:::
**Con los dos porcentajes no se puede saber.** Hace falta cruzar las dos preguntas en la base. Si el cruce diera, por ejemplo, que 15 % cumple las dos, serían $28+19.2-15=32.2\,\%$.

**Qué criterio usar.** Para planear clases o atención en quechua, la lengua. Para saber si un programa llega por igual a los pueblos originarios, la autoidentificación. En un informe largo se muestran las dos.

## Problemas
### Personas que cumplen algún criterio
En un distrito, 40 % se autoidentifica como quechua, 25 % tiene el quechua como lengua materna y 20 % cumple las dos cosas. ¿Qué porcentaje cumple al menos una?
:::respuesta 45 %
Correcto.
:::
:::si 65
Sumaste los dos y contaste dos veces a quienes cumplen ambas.
:::
:::si 40
Esos son los que se autoidentifican. Hay un 5 % más, con la lengua y sin identificarse.
:::
:::pista
Resta una vez a los que están en los dos grupos.
:::
:::solución
$$40+25-20=45$$
:::
### Aumento entre dos encuestas
En 2015 un estudio cuenta 18 % de población indígena por lengua. En 2025, otro cuenta 29 % por autoidentificación. Un periódico titula "crece la población indígena". ¿Qué respondes?
:::opciones
- Que son dos preguntas distintas y la diferencia puede venir solo de eso :: Correcto. En una misma encuesta la diferencia entre las dos ya fue de casi nueve puntos.
- Que es cierto, porque los pueblos originarios tienen más hijos :: Once puntos en diez años no salen de ahí. Primero se comparan medidas iguales.
- Que la segunda está mal, porque no hablan la lengua :: Haber dejado de hablarla no borra la pertenencia a un pueblo.
:::
:::pista
¿Se preguntó lo mismo?
:::
:::solución
La primera. Se busca la lengua en la encuesta de 2025, o la autoidentificación en la de 2015.
:::

## Cuándo no vale
- **La respuesta cambia con el momento.** Depende de quién pregunta, de la lengua de la entrevista y de si hubo una campaña. Un aumento puede ser orgullo y no nacimientos.
- **Que conteste el jefe del hogar por todos** borra diferencias. Un hijo puede verse distinto que su padre.
- **Un pueblo pequeño casi no aparece** en una encuesta nacional. Con 0.9 % de la población, 1200 entrevistas dan unas 11. Hace falta una muestra propia.
- **Juntar a todos en "indígena"** esconde a pueblos muy distintos. Se agrupa solo si no hay muestra para más, y se dice.
- **Es un dato delicado.** Se explica para qué se pide, y la persona puede no contestar.

## En R
```r
A <- 28; L <- 19.2
c(minimo = max(A, L), maximo = min(100, A + L), si_15 = A + L - 15)   # 28 47.2 32.2
# Con la base: mean(se_identifica | lengua == "quechua"), con sus pesos
```

## Para el informe
:::anota
"El {1:28 % se considera quechua, aimara o de un pueblo amazónico por sus costumbres y antepasados}. {2:El 19.2 % aprendió a hablar en una lengua indígena}."
1 arriba | la pregunta completa, no "es indígena"
2 abajo | el otro criterio, aparte
:::

## Dónde leerlo
- <a href="https://revistas.pucp.edu.pe/index.php/debatesensociologia/article/download/10967/11478" target="_blank" rel="noreferrer">Moreno (2014), Debates en Sociología</a>, abierto y en español. De ahí salen los tres porcentajes de 2012.
- <a href="https://www.inei.gob.pe/media/MenuRecursivo/publicaciones_digitales/Est/Lib1642/resumen.pdf" target="_blank" rel="noreferrer">INEI, autoidentificación étnica en el censo de 2017</a>, abierto y en español.
