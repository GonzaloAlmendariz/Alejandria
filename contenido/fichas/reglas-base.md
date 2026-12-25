---
en: data validation rules, edit rules, error localization
simbolos: []
alias: [reglas de validación, reglas de consistencia, consistencia de una base, crítica de la encuesta, validar una base, depuración, inconsistencias, edit rules, Fellegi-Holt]
preguntas: ["¿Qué reviso en una base antes de usarla?", "Una niña de 4 años figura como casada, ¿qué corrijo?"]
respuesta: "Son frases que toda fila debe cumplir. Las que fallan se listan y se investigan. Si no se puede averiguar, se cambia el menor número de datos que resuelva todo."
formula: |
  $$\text{tasa de falla}=\frac{\n{1}{\text{casos que no la cumplen}}}{\n{2}{\text{casos donde la regla aplica}}}$$
  1 arriba | los que hay que revisar
  2 abajo | no toda la base
  lee | la tasa de falla de una regla son los casos que no la cumplen, entre los casos donde aplica.
confunde:
  - [atipicos, "Un valor atípico es raro y puede ser cierto. Una regla rota es imposible: algo está mal escrito."]
---
## La idea
Se escribe cada regla como una frase que se responde con sí o no, y la computadora la prueba en todas las filas.

| Clase | Ejemplo |
|:--|:--|
| Rango | La edad va de 0 a 110 |
| Lista | El departamento es uno de los 25 códigos |
| Salto | Si no trabaja, las horas trabajadas están vacías |
| Coherencia | Quien está casado tiene 12 años o más |
| Suma | Hombres más mujeres da el total del hogar |
| Entre filas | Cada hogar tiene un solo jefe |
| Entre tablas | Cada persona pertenece a un hogar que existe |

**Hay reglas duras y avisos.** Una edad de 200 años es imposible. Un hogar de 14 personas es raro y puede ser cierto. Los avisos se revisan, no se corrigen solos.

**Cuando falla algo, el orden es:**
1. Volver a la fuente: el audio, la hoja, una llamada.
1. Si no se puede, buscar **el menor número de datos** que habría que cambiar para cumplir todas las reglas a la vez.
1. Ese dato se marca como faltante, o se imputa. El valor original se guarda.

La idea del segundo paso es que un error es menos común que tres. Se llama principio de Fellegi y Holt, por los dos autores que la propusieron en la oficina de estadística de Canadá.

## Un ejemplo resuelto
Una fila dice: edad 4, estado civil casada, 2 hijos, estudios universitarios. Falla tres reglas.

- Si se cambia solo la edad, se cumplen las tres.
- Si se deja la edad, hay que cambiar los otros tres datos.

Se marca la edad. Quizá era 34 o 40, y no se adivina: queda como faltante, con una nota.

**Cuánto falla cada regla.** De 1200 personas, 300 tienen hijos menores. En 12 de ellas falta el número de hijos.
:::anota
$$\frac{\n{1}{12}}{\n{2}{300}}=\n{3}{4\,\%}$$
1 arriba | sin el dato
2 abajo | los que debían contestar
3 arriba | sobre 1200 parecería 1 %
:::

## Problemas
### Tasa de una regla
En una base de 800 personas, 200 trabajan. A 10 de las que trabajan les faltan las horas. ¿Qué porcentaje falla la regla?
:::respuesta 5 % 0.05
Correcto.
:::
:::si 1.25
Dividiste entre toda la base. A quien no trabaja no se le preguntan las horas.
:::
:::pista
¿A cuántas personas se les debía preguntar?
:::
:::solución
$10/200=5\,\%$. Conviene mirarla también por encuestador: si nueve de los diez son del mismo, ya se sabe dónde mirar.
:::
### Total que no cuadra
Un hogar dice 5 miembros, 2 hombres y 4 mujeres. Las otras preguntas confirman 2 hombres y nombran a 4 mujeres. ¿Qué dato se cambia?
:::opciones
- El total, a 6 :: Correcto. Los otros dos tienen respaldo en la lista de personas. Con un solo cambio todo cuadra.
- Las mujeres, a 3 :: También cuadra la suma, pero contradice la lista de nombres.
- Los tres, para estar seguros :: Mientras más se cambia, más se inventa.
:::
:::pista
¿Qué cambio respeta todo lo demás que se sabe?
:::
:::solución
La suma sola no dice cuál está mal: cualquiera de los tres la arregla. Lo deciden las demás preguntas.
:::
### Persona de 104 años
La regla de edad marca a una persona de 104 años. ¿Qué se hace?
:::opciones
- Se revisa con la fecha de nacimiento o con el encuestador, y si es cierta se queda :: Correcto. Es rara, no imposible.
- Se borra, porque es un valor atípico :: Borrar lo raro cambia los resultados hacia lo esperado.
- Se cambia por el promedio :: Se inventa un dato, y además se esconde el problema.
:::
:::pista
¿Es una regla dura o un aviso?
:::
:::solución
Una lista de avisos ya revisados evita volver a preguntar por el mismo caso en cada entrega.
:::

## Cuándo no vale
- **Cumplir todas las reglas no significa estar bien.** Una edad de 43 escrita como 34 pasa cualquier regla.
- **El menor cambio supone errores sueltos.** Si alguien corrió una columna completa, hay muchos errores con una sola causa.
- **Demasiadas reglas** llenan la lista de avisos y nadie la lee. Se empieza por las variables del informe.
- **Lo mejor es que no ocurra.** La misma regla puesta en el cuestionario digital avisa cuando la persona todavía está ahí.
- **Un recorrido completo,** con el conteo de cada paso, está en [[caso-base]].

## En R
```r
d <- data.frame(edad = c(4, 35, 51), civil = c("casada", "soltera", "casada"), hijos = c(2, 1, NA))
reglas <- list(rango = quote(edad >= 0 & edad <= 110), casados = quote(civil != "casada" | edad >= 12))
sapply(reglas, function(r) sum(!eval(r, d)))                             # rango 0, casados 1
```
El paquete `validate` hace lo mismo con más comodidad: `validator(edad >= 0, if (civil == "casada") edad >= 12)`. Para ubicar el menor cambio está `errorlocate`.

## Para el informe
"Se aplicaron 38 reglas de consistencia. El 1.2 % de las entrevistas falló alguna. Se corrigieron 9 con el audio, y en 5 el dato quedó como faltante."

## Dónde leerlo
<a href="https://cran.r-project.org/web/packages/validate/" target="_blank" rel="noreferrer">The Data Validation Cookbook</a>, del paquete `validate`, en inglés: reglas de cada clase con ejemplos. El principio del menor cambio está explicado en <a href="https://www150.statcan.gc.ca/n1/pub/12-001-x/2016001/article/14538/02-eng.htm" target="_blank" rel="noreferrer">un artículo de Survey Methodology</a>, la revista de Statistics Canada.
