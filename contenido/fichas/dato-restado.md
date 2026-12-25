---
en: differencing, database reconstruction
simbolos: []
alias: [diferenciación, differencing, ataque por diferencia, reconstrucción de una base, database reconstruction, tablas que se cruzan, dato por resta]
preguntas: ["¿Dos informes seguros pueden revelar algo juntos?", "¿Por qué no puedo pedir el promedio sin el gerente?"]
respuesta: "Dos cifras de grupos casi iguales revelan al que está en uno y no en el otro. Cada tabla puede ser segura y las dos juntas, no."
confunde:
  - [celda-pequena, "Allí la resta se hace dentro de una tabla. Aquí, entre dos tablas o dos informes."]
  - [cuentas-imposibles, "Usa la misma aritmética para hallar errores en un promedio publicado."]
---
## La idea
Un promedio de 20 sueldos no señala a nadie. Otro de 19 tampoco. **Si el segundo es el mismo grupo sin una persona, al restar sale su sueldo exacto:**
:::anota
$$\n{1}{20\,\bar y_{20}}-\n{2}{19\,\bar y_{19}}$$
1 abajo | suma de los veinte
2 arriba | suma de los diecinueve
:::

Pasa sin mala intención en tres situaciones:

1. **Dos cortes de edad casi iguales:** un informe usa de 15 a 18 y otro, de 15 a 19.
1. **Dos fechas:** el mismo cuadro antes y después de que alguien se fuera.
1. **Un tablero con filtros,** donde quien lo usa arma sus propios grupos.

Con muchas tablas se puede hacer más: cada cifra publicada es una condición, y un programa busca qué personas las cumplen todas. Con suficientes condiciones queda una sola respuesta, y es la base original.

## Un ejemplo resuelto
Una empresa inventada publica en su memoria:

| Grupo | Personas | Sueldo promedio |
|:--|--:|--:|
| Todo el personal | 20 | 2500 |
| Personal sin la dirección | 19 | 2200 |

:::anota
$$\n{1}{20\cdot2500}-\n{2}{19\cdot2200}=8200$$
1 abajo | 50 000 soles
2 arriba | 41 800 soles
:::
**La directora gana 8200 soles,** y nadie lo escribió.

El arreglo es publicar solo uno de los dos promedios, o usar grupos que se diferencien en varias personas. Redondear a la centena ayuda poco: con promedios de 2500 y 2200 ya redondeados, el sueldo queda entre 6250 y 10 150.

## Problemas
### Sueldo de quien se fue
En marzo, 10 personas ganaban 3000 en promedio. En abril, después de una renuncia, las 9 que quedan ganan 2800. No hubo aumentos. ¿Cuánto ganaba quien se fue?
:::respuesta 4800 0.5 soles
Correcto.
:::
:::si 200
Es la diferencia de los promedios. Hay que restar las sumas.
:::
:::pista
Suma de marzo menos suma de abril.
:::
:::solución
$30\,000-25\,200=4800$.
:::
### Dos cortes de edad
Un informe dice que hay 34 adolescentes embarazadas de 15 a 19 años en un distrito. Otro, con los mismos datos, dice 33 de 15 a 18. ¿Cuántas tienen 19?
:::respuesta 1 0.001
Correcto. En un distrito chico se sabe quién es.
:::
:::si 67
Se restan: las de 15 a 18 están dentro del otro grupo.
:::
:::pista
Un grupo contiene al otro.
:::
:::solución
$34-33=1$. Por eso conviene usar siempre los mismos cortes de edad.
:::
### Un tablero con filtros
Un tablero deja filtrar por área, sexo, edad y antigüedad, y oculta los grupos con menos de 5. ¿Está protegido?
:::opciones
- No, se pueden restar dos grupos grandes que se diferencian en una persona :: Correcto. Cada filtro por separado cumple y la resta revela.
- Sí, porque nunca muestra menos de 5 :: Muestra 12 y 11 en dos filtros casi iguales.
- Sí, si solo entra el personal de la empresa :: Son justo quienes pueden reconocer a un compañero.
:::
:::pista
¿Qué pasa al comparar dos filtros?
:::
:::solución
Se ofrecen pocos filtros, con categorías fijas, y no se deja combinarlos todos. En encuestas de clima laboral es la primera duda del personal.
:::

## Cuándo no vale
- **Los grupos tienen a personas distintas.** Dos muestras diferentes no se pueden restar.
- **Las cifras llevan pesos y redondeo.** La resta da un rango y no un número. Hay que ver si el rango es angosto.
- **Se agregó azar a cada cifra.** Para eso se creó la [[privacidad-diferencial]].

## En R
```r
20 * 2500 - 19 * 2200                          # 8200
# Con los promedios redondeados a la centena, el sueldo está entre:
c(20 * 2450 - 19 * 2250, 20 * 2550 - 19 * 2150)   # 6250 y 10150
```

## Para el informe
"Todas las tablas usan los mismos grupos de edad y las mismas áreas. No se entregan cortes adicionales que se diferencien de los publicados en menos de 5 personas."

## Dónde leerlo
Garfinkel, Abowd y Martindale, <a href="https://simson.net/clips/academic/2019.CACM.Database_Reconstruction.pdf" target="_blank" rel="noreferrer">Understanding Database Reconstruction Attacks on Public Data</a>, reconstruyen un barrio inventado de siete personas a partir de sus tablas. En inglés.
