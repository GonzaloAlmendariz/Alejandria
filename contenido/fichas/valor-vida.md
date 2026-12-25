---
en: value of a statistical life
simbolos: ["d", "r"]
alias: [valor estadístico de una vida, value of a statistical life, VSL, valor de la vida, costo de una muerte, reducción de riesgo, capital humano]
preguntas: ["¿Cómo se pone precio a evitar una muerte?", "¿Qué cifra usa el Perú por una muerte evitada?"]
respuesta: "Es lo que un grupo paga por bajar un poco el riesgo de todos, dividido entre las muertes que así se evitan. No es el precio de una persona."
formula: |
  $$\text{valor}=\frac{\n{1}{d}}{\n{2}{r}}$$
  1 arriba | lo que paga cada persona por bajar su riesgo
  2 abajo | cuánto baja ese riesgo
  lee | el valor es lo que cada persona paga, dividido entre lo que baja su riesgo.
figura: valor-vida
confunde:
  - [tabla-vida, "**\"Es lo que vale una persona.\"** Es falso. Nadie sabe quién se salvará. Se mide cuánto paga la gente por un riesgo un poco menor."]
  - [disposicion-pagar, "Es la forma de averiguar $d$. Con ella se construye este valor."]
---
## La idea
Un semáforo cuesta dinero y evita muertes. Decidir si se pone es ponerle un valor a evitarlas, aunque no se diga. Escribirlo permite tratar igual a todas las obras.

**Primera forma: lo que la gente paga.** Se mira cuánto más se paga por un auto más seguro, o cuánto más gana quien acepta un trabajo riesgoso.

**Segunda forma: lo que se deja de producir.** Se suman los ingresos que la persona habría tenido, en valor de hoy. Es más fácil de calcular y da menos, porque deja fuera todo lo que no es trabajo.

El Perú usa la segunda: **465 784.50 soles** por cada muerte prematura. Es de 2016, y el estudio que la calculó la llama un límite inferior.

En la fórmula, $d$ es lo que paga cada persona y $r$, cuánto baja su riesgo.

## Un ejemplo resuelto
Datos inventados. En una ciudad de 100 000 habitantes, cada uno pagaría 40 soles al año por una medida que baja el riesgo de morir atropellado de 3 a 1 por cada 100 000.
:::anota
$$\frac{\n{1}{40}}{\n{2}{2/100\,000}}=\n{3}{2\,000\,000}$$
1 arriba | soles que paga cada uno
2 abajo | dos muertes menos por cada 100 000
3 arriba | soles por muerte evitada
:::
Dicho de otro modo: entre todos ponen 4 millones y se evitan 2 muertes.

**El supuesto que más pesa es la tasa de descuento.** En el estudio peruano, el valor es 465 785 soles con una tasa de 8 %, y 1 149 079 con una de 4 %.

## Problemas
### Valor a partir de un pago
Cada persona pagaría 30 soles por bajar su riesgo de muerte en 1 de cada 50 000. ¿Cuántos soles es el valor estadístico?
:::respuesta 1500000
Correcto.
:::
:::si 0.0006
Dividiste 30 entre 50 000. Hay que dividir entre el riesgo, que es $1/50\,000$.
:::
:::si 30
Es lo que paga una persona. Falta juntar a las 50 000.
:::
:::pista
Entre 50 000 personas se evita una muerte.
:::
:::solución
$30\cdot50\,000=1\,500\,000$.
:::
### Semáforos
Unos semáforos evitan 2 muertes al año y cuestan 500 000 soles al año. Con 465 785 soles por muerte evitada, ¿cuántos soles quedan de beneficio neto al año?
:::respuesta 431570
Correcto.
:::
:::si 931570
Falta restar el costo.
:::
:::si -34215
Contaste una sola muerte evitada.
:::
:::pista
Beneficio de las dos muertes, menos el costo.
:::
:::solución
$2\cdot465\,785-500\,000=431\,570$.
:::
### Valores por sexo
El estudio peruano calcula 520 911 soles para los hombres y 413 067 para las mujeres. ¿Cuál se usa en un proyecto?
:::opciones
- El promedio, para todas las personas :: Correcto. La diferencia viene de que ellas ganan menos y trabajan más sin pago. Usarla llevaría esa desigualdad a la obra.
- Cada uno para su sexo, porque es más exacto :: Una obra que protege a mujeres valdría menos por la brecha de sueldos.
- El más alto, para no quedarse corto :: Si se quiere un valor mayor, se cambia para todos y se dice.
:::
:::pista
¿De dónde sale la diferencia?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Para una persona con nombre.** Un rescate no se decide con esta cuenta, ni una indemnización.
- **Para comparar con otro país sin ajustar.** Los valores de países ricos son mucho mayores porque ahí se puede pagar más.
- **Si salva sobre todo a niños o a ancianos,** contar muertes trata igual 70 años de vida que 5. Ahí ayudan los [[avad|años de vida ajustados]].

## Para el informe
:::anota
"Se valoró cada muerte evitada en 465 785 soles, {1:el parámetro oficial}. {2:El proyecto convendría con cualquier valor sobre 250 000}."
1 arriba | la fuente
2 abajo | desde qué valor conviene, para quien no acepte el oficial
:::

## Dónde leerlo
- MEF, <a href="https://www.mef.gob.pe/contenidos/inv_publica/docs/parametros_evaluacion_social/Valor_Estadistico_Vida.pdf" target="_blank" rel="noreferrer">estudio del valor estadístico de la vida</a>. El método, los valores por edad y sexo, y sus límites. Se leyó salvo el tramo final.
- MEF, <a href="https://www.mef.gob.pe/contenidos/inv_publica/anexos/anexo11_directiva001_2019EF6301.pdf" target="_blank" rel="noreferrer">Anexo 11: parámetros de evaluación social</a>. El valor vigente en diciembre de 2026.
