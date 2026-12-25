---
en: target versus process limits
simbolos: []
alias: [meta dentro de los límites, capacidad de cumplir una meta, semáforo de metas, RAG, rojo ámbar verde, cumplir la meta por azar, variation and assurance]
preguntas: ["Un mes cumplimos la meta y otro no. ¿Qué cambió?", "¿Esta meta se puede cumplir como trabajamos hoy?"]
respuesta: "Se compara la meta con los límites del servicio. Si queda entre ellos, se cumplirá unos meses sí y otros no, por azar, sin que nadie haga nada distinto."
figura: meta-limites
confunde:
  - [fijar-meta, "Allí se decide qué meta poner. Aquí, si el servicio de hoy puede cumplirla."]
  - [capacidad-proceso, "Es la misma pregunta para cada caso atendido, no para el dato del mes."]
---
## La idea
Los límites dicen qué puede dar el servicio como está. La meta dice qué se quiere. Al ponerlas juntas hay tres situaciones, si más es mejor:

| La meta queda | Lo que pasará | Qué hacer |
|:--|:--|:--|
| Debajo de los dos límites | Se cumple siempre | Mantener, o subir la meta |
| Entre los límites | A veces sí, a veces no, por azar | Mejorar el servicio, no perseguir cada mes |
| Encima de los dos límites | No se cumple nunca | Cambiar cómo se trabaja, o revisar la meta |

**La parte de meses en que se cumple** se calcula con el promedio $m$ y la desviación $\sigma$ entre meses:
:::anota
$$\Phi\Bigl(\frac{\n{1}{m}-\n{2}{\text{meta}}}{\sigma}\Bigr)$$
1 arriba | lo que da el servicio
2 abajo | lo que se pide
:::

**Un semáforo de verde y rojo esconde esto.** Pasa de un color a otro y cada cambio parece un logro o una falta.

## Un ejemplo resuelto
Un centro cumple el 78 % de sus citas en promedio, con desviación de 4 puntos entre meses. La meta es 80. Son cifras inventadas.
:::anota
$$\Phi\Bigl(\frac{78-80}{\n{1}{4}}\Bigr)=\Phi(-0.5)=0.31$$
1 abajo | variación entre meses
:::

**Cumplirá cerca de cuatro meses al año sin cambiar nada.** Los límites van de 66 a 90 y la meta está en medio.

**¿Qué haría falta para cumplirla siempre?** Que el límite de abajo llegue a 80. Con la misma variación, el promedio tendría que subir a 92. Si la variación bajara a la mitad, bastaría con 86. **Muchas veces es más fácil volver parejo el servicio que subir el promedio.**

## Problemas
### Meses en que se cumple
Un servicio tiene promedio de 85 y desviación de 5 entre meses. La meta es 80 o más. ¿Qué porcentaje de los meses la cumple?
:::respuesta 84.1 0.2 %
Correcto.
:::
:::si 100
El promedio está sobre la meta, pero los meses varían.
:::
:::pista
La meta está a una desviación por debajo.
:::
:::solución
$\Phi(1)=0.841$. Faltará a la meta unos dos meses al año, sin que haya ningún problema nuevo.
:::
### Promedio necesario
La meta es 90 y la desviación entre meses, 2. ¿Qué promedio hace falta para que el límite de abajo llegue a la meta?
:::respuesta 96 0.01
Correcto.
:::
:::si 92
Con una desviación de margen, uno de cada seis meses quedaría por debajo.
:::
:::pista
El límite de abajo es el promedio menos tres desviaciones.
:::
:::solución
$90+3\cdot2=96$.
:::
### Premio mensual
Hay un bono para los equipos que cumplen la meta cada mes. En todos los equipos la meta queda entre los límites. ¿Qué premia el bono?
:::opciones
- Sobre todo la suerte del mes :: Correcto. Los mismos equipos ganan unas veces y pierden otras.
- El esfuerzo, porque quien cumple hizo más :: Con el mismo esfuerzo, cumple unos meses y otros no.
- A los equipos con mejor promedio :: Ayuda un poco. Entre equipos parecidos decide el azar.
:::
:::pista
¿Qué cambia de un mes a otro en un equipo estable?
:::
:::solución
Además invita a mover casos de un mes al otro. Es más justo mirar el promedio de un año, con su error.
:::

## Cuándo no vale
- **Si el servicio no es estable,** los límites no predicen nada. Primero se corrige lo especial.
- **La fórmula supone meses parecidos a una normal.** Con porcentajes cercanos a 100, sobrestima.
- **Que la meta no se alcance no la vuelve absurda.** Puede ser una obligación legal. Entonces lo que cambia es el servicio.

## En R
```r
round(pnorm((78 - 80) / 4), 2)            # 0.31
c(80 + 3 * 4, 80 + 3 * 2)                 # 92 y 86
round(pnorm((85 - 80) / 5), 3)            # 0.841
```

## Para el informe
"El centro promedia 78 % y la meta es 80. Con la variación actual la cumple en tres de cada diez meses. Para cumplirla de forma pareja hace falta un cambio en el servicio."

## Dónde leerlo
La <a href="https://www.england.nhs.uk/wp-content/uploads/2019/12/making-data-count-strengthening-your-decisions.pdf" target="_blank" rel="noreferrer">guía del servicio de salud inglés</a> propone reemplazar los semáforos por esta lectura. En inglés.
