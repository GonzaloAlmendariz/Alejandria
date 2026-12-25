---
en: model drift, dataset shift, monitoring
simbolos: []
alias: [deriva del modelo, model drift, concept drift, dataset shift, monitoreo de un modelo, modelo desactualizado, cuándo reentrenar, actualizar un modelo, mantenimiento de un modelo]
preguntas: ["El modelo se hizo hace tres años. ¿Sigue sirviendo?", "¿Cada cuánto hay que rehacer un modelo?"]
respuesta: "El mundo cambia y el modelo no. Cada mes se compara cuántos casos predijo y cuántos ocurrieron, y se corrige lo mínimo que haga falta."
formula: |
  $$\n{1}{200}\;\text{y}\;\n{2}{300}$$
  1 arriba | casos que el modelo esperaba
  2 abajo | casos que ocurrieron
  lee | esperaba doscientos y ocurrieron trescientos.
figura: modelo-envejece
confunde:
  - [calibrar-modelo, "Ahí está cómo se corrige. Aquí, cómo se nota a tiempo que hace falta."]
  - [grafico-control, "Vigila una cifra en el tiempo. Aquí se vigila la distancia entre lo predicho y lo ocurrido."]
---
## La idea
Un modelo aprende de una época. Después cambian los precios, las reglas o la gente que llega. Hay tres cambios distintos:

| Qué cambió | Ejemplo | Qué suele bastar |
|:--|:--|:--|
| Cuánto ocurre | Una crisis sube la deserción en todas partes | Corregir todos los momios con un número |
| Quién llega | El programa se abre a zonas rurales | Revisar si ahí acierta igual |
| La relación | Trabajar ya no aleja del colegio, porque hay turno de noche | Ajustar el modelo otra vez |

**Los tres se ven en lugares distintos.** El primero, al comparar esperados y observados. El segundo, al comparar las variables de hoy con las de antes, sin esperar los resultados. El tercero, en que el modelo ordena peor.

**Se corrige lo mínimo.** Rehacer un modelo con los pocos casos de los últimos meses puede dejarlo peor: aprende el azar de esos meses. Primero se prueba con un número, después con dos, y solo si no alcanza se rehace.

**Un modelo que se usa cambia lo que mide.** Si se ayuda a quienes tenían más riesgo y la ayuda sirve, dejarán menos el colegio. El modelo parecerá equivocado justo porque funcionó.

## Un ejemplo resuelto
Un modelo de deserción se hizo cuando dejaba el colegio el 20 %. Este año, entre 1000 estudiantes, esperaba 200 y ocurrieron 300. Son datos inventados.

**¿Puede ser azar?** Con 1000 estudiantes y 20 %, el error estándar es de 13 casos:
:::anota
$$\sqrt{1000\cdot\n{1}{0.2}\cdot\n{2}{0.8}}=12.6\qquad\frac{300-200}{12.6}=7.9$$
1 abajo | dejan el colegio
2 arriba | siguen
:::
Casi 8 errores estándar. No es azar.

**La corrección más simple** multiplica los momios de todos:
:::anota
$$\frac{\n{1}{0.3/0.7}}{\n{2}{0.2/0.8}}=1.71$$
1 arriba | momios de este año
2 abajo | momios de cuando se hizo
:::

A quien el modelo le daba 50 %, con momios de 1, le corresponden ahora 1.71: **63 %**. Después de corregir se revisa si ordena igual que antes. Si sí, no hace falta más.

## Problemas
### Errores estándar de distancia
Un modelo esperaba 100 casos entre 1000 personas, el 10 %. Ocurrieron 119. ¿A cuántos errores estándar está?
:::respuesta 2 0.05
Correcto.
:::
:::si 19
Esos son los casos de más. Falta dividir entre el error estándar.
:::
:::si 0.19
Dividiste entre 100. Se divide entre el error estándar, 9.49.
:::
:::pista
El error estándar es $\sqrt{1000\cdot0.1\cdot0.9}$.
:::
:::solución
$19/9.49=2.0$. Está en el límite: se espera otro mes antes de tocar el modelo.
:::
### Corregir por la nueva tasa
Un modelo se hizo con una tasa de 50 %. Hoy es de 20 %. ¿Cuánto es ahora la probabilidad de alguien a quien le daba 80 %, en porcentaje?
:::respuesta 50 %
Correcto.
:::
:::si 32
Multiplicaste 80 % por $20/50$. Se corrigen los momios.
:::
:::si 20
Esa es la tasa nueva. A esta persona le corresponde más que el promedio.
:::
:::pista
Los momios pasan de 1 a 0.25: se multiplica por 0.25.
:::
:::solución
Los momios de 80 % son 4. $4\cdot0.25=1$, que es 50 %. La cuenta es aproximada, porque los momios promedio no son el promedio de los momios.
:::
### El modelo que funcionó
Un municipio visita a las 200 familias con mayor riesgo según un modelo. Al año, esas familias tuvieron muchos menos problemas de lo previsto. ¿Qué se concluye del modelo?
:::opciones
- No se sabe, porque las visitas cambiaron el resultado :: Correcto. Puede haber acertado y las visitas haber servido.
- Que exagera el riesgo :: Es posible, y las visitas lo explican igual de bien.
- Que las visitas funcionan :: También es posible. Falta un grupo de comparación.
:::
:::pista
¿Qué habría pasado sin las visitas?
:::
:::solución
Se deja al azar a unas pocas familias de riesgo parecido con la atención habitual. Con ellas se revisa el modelo y se mide el efecto de las visitas.
:::

## Cuándo no vale
- **Si el resultado tarda años en conocerse,** comparar esperados y observados llega tarde. Se vigilan las variables y quién llega.
- **Un mes raro no es una tendencia.** Se fija antes cuánta distancia obliga a actuar.
- **Un total que cuadra puede esconder dos errores** que se cancelan entre regiones. Se mira por grupo.
- **Si el modelo decide sobre personas,** cada cambio se anota con fecha y motivo.

## En R
```r
(300 - 200) / sqrt(1000 * 0.2 * 0.8)                 # 7.9
k <- (0.3 / 0.7) / (0.2 / 0.8); k                    # 1.71
nueva <- function(p, k) { o <- p / (1 - p) * k; o / (1 + o) }
nueva(0.5, k)                                        # 0.63
nueva(0.8, (0.2 / 0.8) / 1)                          # 0.50
```

## Para el informe
"El modelo se revisa cada trimestre. Este año ocurrieron 300 abandonos y esperaba 200, así que se corrigió el nivel de todas las probabilidades. El orden de prioridad no cambió."

## Dónde leerlo
Un <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6857513" target="_blank" rel="noreferrer">artículo abierto</a> propone una prueba para elegir la menor corrección que baste, y la aplica a modelos de hospitales. En inglés.
