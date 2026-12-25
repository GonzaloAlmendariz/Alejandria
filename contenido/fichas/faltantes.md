---
en: missing data, MCAR, MAR, MNAR
simbolos: []
alias: [datos faltantes, valores perdidos, valores faltantes, missing, NA, casos completos, eliminación por lista, listwise, MCAR, MAR, MNAR, imputación por la media]
preguntas: ["Hay celdas vacías en mi base. ¿Las borro?", "¿Puedo llenar los vacíos con el promedio?"]
respuesta: "Importa por qué falta cada dato, además de cuántos faltan. Borrar las filas incompletas solo es inofensivo cuando faltan por azar."
figura: faltantes
confunde:
  - [no-responde, "Ahí falta la persona entera, y se corrige con pesos. Aquí la persona respondió y dejó algunas preguntas en blanco."]
  - [perdidos, "Ahí se perdió a alguien entre la primera medición y la última. Las tres clases de esta ficha también sirven para pensar ese caso."]
---
## La idea
Los programas borran sin avisar cualquier fila con un vacío en las variables del modelo. Con diez variables y solo un 5 % de vacíos en cada una, quedan completas $0.95^{10}=0.60$ de las filas. Se pierde el 40 % de la muestra.

Lo segundo es peor: los que quedan pueden ser distintos. Hay tres casos.

| Nombre | Qué lo decide | Ejemplo con el ingreso |
|:--|:--|:--|
| Por azar completo (MCAR) | Nada que se relacione con la persona | Se borró una parte del archivo |
| Por azar condicionado (MAR) | Algo que sí se midió | En zona urbana responden menos |
| No por azar (MNAR) | El propio valor que falta | Quien gana más no lo dice |

- En el primero, borrar solo quita precisión.
- En el segundo, borrar sesga, y se corrige con lo que sí se midió.
- En el tercero, los datos no alcanzan. Se prueba con supuestos distintos y se informan los resultados.

**Los datos no dicen en cuál de los dos últimos se está.** Haría falta el valor que no se tiene. Se decide con lo que se sabe del campo.

## Un ejemplo resuelto
Se pregunta el ingreso, con datos inventados. En zona urbana responden menos:

| Zona | Parte de la población | Ingreso promedio | Responde |
|:--|--:|--:|--:|
| Urbana | 60 % | 1500 | 50 % |
| Rural | 40 % | 900 | 90 % |

El promedio de los que respondieron junta 30 urbanos y 36 rurales de cada 100 personas:
:::anota
$$\frac{\n{1}{0.30}\cdot1500+\n{2}{0.36}\cdot900}{0.66}=1173$$
1 arriba | $0.60\cdot0.50$ responde
2 abajo | $0.40\cdot0.90$ responde
:::

El real es $0.60\cdot1500+0.40\cdot900=1260$. Se pierden 87 soles sin que nadie haya mentido.

Como la zona se conoce, se arregla: se promedia dentro de cada zona y se juntan con su parte de la población. Llenar los vacíos con 1173 no arregla nada. El promedio queda igual de mal, y además la variación sale demasiado chica.

| Arreglo | Promedio | Error estándar |
|:--|:--|:--|
| Borrar filas | Bien solo si falta por azar completo | Bien en ese caso, más grande |
| Llenar con el promedio | Igual que borrar | Demasiado chico |
| Llenar con la predicción de una regresión | Bien si es azar condicionado | Demasiado chico |
| [[imputacion-multiple|Imputación múltiple]] | Bien si es azar condicionado | Bien |

## Problemas
### Filas completas
Una regresión usa 8 variables. Cada una tiene 10 % de vacíos, repartidos por separado. ¿Qué parte de las filas queda completa?
:::respuesta 0.43 0.005
Correcto.
:::
:::si 0.2
Sumaste los vacíos. Una misma fila puede tener dos.
:::
:::si 0.9
Eso es con una sola variable.
:::
:::pista
$0.9^8$.
:::
:::solución
$0.9^8=0.43$. Se pierde más de la mitad de la muestra.
:::
### Promedio de los que respondieron
Dos zonas tienen la misma población. El promedio es 10 en una y 20 en la otra. Responde el 80 % en la primera y el 40 % en la segunda. ¿Qué promedio dan los que respondieron?
:::respuesta 13.33
Correcto.
:::
:::si 15
Ese es el real. Los que respondieron no se reparten por mitades.
:::
:::si 8
Usaste el 80 % y el 40 % sin dividir entre los que respondieron.
:::
:::pista
De cada 200 personas responden 80 y 40.
:::
:::solución
$(80\cdot10+40\cdot20)/120=13.33$. El real es 15.
:::
### Caso imposible de distinguir
Un analista ve que los que no dijeron su ingreso tienen la misma edad, zona y educación que los demás. Concluye que faltan por azar. ¿Es correcto?
:::opciones
- No: puede faltar por el propio ingreso, y eso no se ve en los datos :: Correcto. Que se parezcan en lo medido no dice nada sobre lo que falta.
- Sí, porque se parecen en todo lo medido :: Descarta que dependa de la edad, la zona o la educación. No descarta que dependa del ingreso.
- Sí, si la diferencia no es significativa :: Ninguna prueba con los datos observados lo resuelve.
:::
:::pista
¿Qué dato haría falta para comprobarlo?
:::
:::solución
Se informa el resultado principal y uno con otro supuesto: por ejemplo, que quienes no respondieron ganan 20 % más. Si la conclusión no cambia, es más firme.
:::

## Cuándo no vale
- **Si el vacío es una respuesta.** "No aplica" no es un dato que falta: a quien no tiene hijos no se le pregunta la edad de sus hijos.
- **Si se crea una categoría "sin dato"** y se la usa como control. Parece inofensivo y sesga los demás coeficientes, salvo en un experimento con datos del inicio.
- **Con muy pocos vacíos,** menos de 5 % en total, borrar suele cambiar poco. Se dice cuántas filas fueron.
- **Si los códigos 99 siguen en la base,** el programa no sabe que faltan. Primero, [[codigos-especiales]].

## En R
```r
0.95^10                                              # 0.599
(0.6 * 0.5 * 1500 + 0.4 * 0.9 * 900) / (0.3 + 0.36)  # 1172.7
colSums(is.na(airquality))                           # Ozone 37, Solar.R 7
nrow(airquality); sum(complete.cases(airquality))    # 153 y 111
```

## Para el informe
"El 18 % no declaró su ingreso, más en zona urbana. Se corrigió con imputación múltiple, usando zona, edad, educación y tipo de empleo. Con solo los casos completos, el ingreso promedio habría salido 7 % menor."

## Dónde leerlo
<a href="https://stefvanbuuren.name/fimd/sec-MCAR.html" target="_blank" rel="noreferrer">Flexible Imputation of Missing Data</a>, de Stef van Buuren, capítulo 1, en inglés: las tres clases y qué hace cada arreglo simple.
