---
en: generalizability theory
simbolos: ["σ_p²", "σ_c²", "σ_pc²"]
alias: [teoría de la generalizabilidad, generalizability theory, teoría G, estudio G, estudio D, cuántos correctores, fuentes de error, coeficiente de generalizabilidad, dependabilidad, phi]
preguntas: ["¿Cuántos correctores necesito por ensayo?", "¿La nota depende de quién corrige?"]
respuesta: "Separa cuánto de una nota viene de la persona, cuánto de la exigencia del corrector y cuánto del resto. Con eso se calcula cuántos correctores hacen falta."
formula: |
  $$\text{error de la nota}=\frac{\n{1}{\sigma_c^2}+\n{2}{\sigma_{pc}^2}}{\n{3}{m}}$$
  1 arriba | unos correctores son más exigentes
  2 arriba | gustos y descuidos en cada trabajo
  3 abajo | correctores por trabajo
  lee | la varianza del error de una nota es la de los correctores más la del resto, dividida entre los correctores.
figura: generalizabilidad
apuesta:
  p: "Tres correctores ordenan los trabajos casi igual, y uno pone siempre 4 puntos menos que otro. ¿La nota es confiable?"
  o: ["Para ordenar sí, para aprobar no", "Sí, porque ordenan igual", "No, para nada"]
  x: "Si solo importa el orden, la exigencia no estorba. Si hay una nota mínima, a quien le toca el exigente le cuesta más."
confunde:
  - [fiabilidad, "Allí hay un solo error, todo junto. Aquí se reparte entre sus causas, y se sabe cuál conviene reducir."]
  - [kappa, "Allí se mide si dos personas clasifican igual. Aquí se mide cuánto varía una nota y por qué."]
  - [repetir-reproducir, "Es la misma idea con instrumentos: lo que varía al repetir y lo que varía entre medidores."]
---
## Notación
Cinco ensayos, cada uno corregido por las mismas tres personas, sobre 20. Son datos inventados.

| Ensayo | Ana | Beto | Caro | Promedio |
|:--|--:|--:|--:|--:|
| 1 | 7 | 7 | 10 | 8 |
| 2 | 7 | 10 | 13 | 10 |
| 3 | 10 | 13 | 13 | 12 |
| 4 | 13 | 14 | 15 | 14 |
| 5 | 13 | 16 | 19 | 16 |
| Promedio | 10 | 12 | 14 | 12 |

- $n_p$ | **Los trabajos corregidos.** | $5$
- $m$ | **Los correctores de cada trabajo.** | $3$
- $\sigma_p^2$ | **Lo que varían los trabajos.** Es lo que interesa. | $9.58$
- $\sigma_c^2$ | **Lo que varía la exigencia** de un corrector a otro. | $3.75$
- $\sigma_{pc}^2$ | **Lo que queda:** gustos por un trabajo y descuidos. | $1.25$
- $\text{CM}_p,\,\text{CM}_c,\,\text{CM}_{pc}$ | **Los cuadrados medios** de trabajos, correctores y resto. | $30$, $20$ y $1.25$

### Símbolos de fichas anteriores
- $E(\cdot)$ | **La esperanza:** el promedio que se espera. |

## Definición y supuestos
Cada nota se escribe como una suma:
:::anota
$$X_{pc}=\mu+\n{1}{\nu_p}+\n{2}{\nu_c}+\n{3}{\nu_{pc}}$$
1 arriba | el trabajo
2 abajo | la exigencia
3 arriba | lo demás
:::

**Hay dos errores, según para qué se usa la nota:**
- **Para ordenar** solo estorba $\sigma_{pc}^2$. La exigencia sube o baja a todos por igual.
- **Para comparar con una nota mínima** estorban las dos.

1. **Los correctores son una muestra** de los que podrían haber corregido.
1. **Todos corrigen todos los trabajos,** sin ver la nota de los demás.
1. Las tres partes no están relacionadas entre sí.

## Teorema
### a. Las varianzas salen de los cuadrados medios
:::anota
$$\sigma_p^2=\frac{E(\text{CM}_p)-\n{1}{E(\text{CM}_{pc})}}{m},\quad\sigma_c^2=\frac{E(\text{CM}_c)-E(\text{CM}_{pc})}{\n{2}{n_p}}$$
1 arriba | se descuenta el azar
2 abajo | los trabajos
:::
### b. Error de un promedio
Con $m$ correctores, la varianza del error es $\sigma_{pc}^2/m$ para ordenar y $(\sigma_c^2+\sigma_{pc}^2)/m$ para comparar con un mínimo.
### c. Para ordenar, es el alfa
La parte de la varianza de los promedios que viene de los trabajos se estima con $1-\text{CM}_{pc}/\text{CM}_p$, que es el alfa de Cronbach con los correctores como preguntas.

## Demostración
**El plan.** Se mira qué queda dentro de un promedio por trabajo y de un promedio por corrector. Cada uno lleva una parte de interés y una de azar, y la de azar se resta.

### 1. Promedio de un trabajo
El promedio de $m$ notas del trabajo $p$ es
:::anota
$$\bar X_p=\mu+\nu_p+\n{1}{\bar\nu_c}+\n{2}{\frac1m\sum_c\nu_{pc}}$$
1 arriba | igual para todos los trabajos
2 abajo | varianza $\sigma_{pc}^2/m$
:::
La exigencia promedio es la misma en todos, porque los corrigieron las mismas personas. La varianza entre trabajos es entonces $\sigma_p^2+\sigma_{pc}^2/m$. El cuadrado medio es $m$ veces eso: $E(\text{CM}_p)=m\sigma_p^2+\sigma_{pc}^2$. Lo mismo con los correctores da $E(\text{CM}_c)=n_p\sigma_c^2+\sigma_{pc}^2$. Y $E(\text{CM}_{pc})=\sigma_{pc}^2$. Se despeja. **Queda probado (a).**
:::usa anova
El cuadrado medio entre grupos es el tamaño del grupo por la varianza de los promedios.
:::
:::cuenta Con los cinco ensayos
$(30-1.25)/3=9.58$ y $(20-1.25)/5=3.75$.
:::
### 2. Los dos errores
Al ordenar, se comparan trabajos entre sí y la exigencia se cancela. Queda $\sigma_{pc}^2/m$. Contra una nota mínima no hay con qué cancelarla: el promedio de $m$ exigencias tiene varianza $\sigma_c^2/m$, y se suma. **Queda probado (b).**
:::cuenta Con un solo corrector
Para ordenar, 1.25. Contra un mínimo, $3.75+1.25=5$: un error de $\sqrt5=2.2$ puntos sobre 20.
:::
### 3. El coeficiente
Por el paso 1, $\sigma_p^2/(\sigma_p^2+\sigma_{pc}^2/m)$ es $m\sigma_p^2/E(\text{CM}_p)$. Y $m\sigma_p^2=E(\text{CM}_p)-E(\text{CM}_{pc})$. Al dividir queda $1-E(\text{CM}_{pc})/E(\text{CM}_p)$, y se reemplazan por los de la muestra. **Queda probado (c).**
:::cuenta En la tabla
$1-1.25/30=0.958$. Por el otro camino, $9.583/(9.583+1.25/3)=0.958$.
:::

## Un ejemplo resuelto
**¿Cuántos correctores hacen falta?** Se calcula qué parte de la varianza de la nota viene del trabajo, para cada número de correctores:

| Correctores | Para ordenar | Contra un mínimo |
|--:|--:|--:|
| 1 | 0.88 | 0.66 |
| 2 | 0.94 | 0.79 |
| 3 | 0.96 | 0.85 |
| 5 | 0.97 | 0.91 |

:::anota
$$\frac{9.58}{9.58+\n{1}{(3.75+1.25)}/\n{2}{2}}=0.79$$
1 arriba | exigencia y resto
2 abajo | dos correctores
:::

Para premiar a los tres mejores, un corrector alcanza. Para decidir quién aprueba, ni tres llegan a 0.90.

**Qué conviene reducir.** Aquí tres cuartas partes del error son exigencia. Se arregla con una pauta común y una sesión de práctica, y cuesta menos que pagar más correctores.

## Problemas
### Varianza entre trabajos
Cuatro correctores califican los mismos trabajos. El cuadrado medio de los trabajos es 50 y el del resto, 10. ¿Cuánto vale la varianza entre trabajos?
:::respuesta 10 0.01
Correcto.
:::
:::si 12.5
Falta descontar el azar antes de dividir.
:::
:::pista
$(50-10)/4$.
:::
:::solución
$40/4=10$.
:::
### Nota con mínimo aprobatorio
Las varianzas son 12 entre trabajos, 3 entre correctores y 5 del resto. Cada trabajo lo ven dos correctores y se aprueba con 11. ¿Qué parte de la varianza de la nota viene del trabajo?
:::respuesta 0.75 0.005
Correcto.
:::
:::si 0.83
Esa sirve para ordenar. Contra una nota mínima también cuenta la exigencia.
:::
:::si 0.6
Eso es con un solo corrector.
:::
:::pista
El error es $(3+5)/2$.
:::
:::solución
$12/(12+4)=0.75$.
:::
### Correctores necesarios
Con las varianzas 12, 3 y 5, se quiere que al menos el 90 % de la varianza de la nota venga del trabajo, al comparar con un mínimo. ¿Cuántos correctores por trabajo?
:::respuesta 6 0 correctores
Correcto.
:::
:::si 4
Eso alcanza para ordenar. Falta contar la exigencia.
:::
:::pista
El error puede ser como máximo $12/9=1.33$.
:::
:::solución
$8/m\le1.33$ pide $m\ge6$.
:::
### Uso de la nota
¿En cuál de estos usos la diferencia de exigencia entre correctores **no** perjudica a nadie?
:::opciones
- Elegir los cinco mejores ensayos, si todos los corrige la misma persona :: Correcto. La exigencia mueve a todos igual y el orden no cambia.
- Aprobar a quienes sacan 11 o más, con un corrector distinto por aula :: A las aulas del corrector exigente les cuesta más aprobar.
- Elegir los cinco mejores del colegio, con un corrector distinto por aula :: Los del corrector generoso salen con ventaja.
:::
:::pista
¿A todos les tocó la misma vara?
:::
:::solución
Ordenar solo es seguro si todos pasaron por los mismos correctores.
:::
### Correctores distintos para cada trabajo
Cada trabajo lo corrigen $m$ personas distintas, elegidas al azar entre muchas. Demuestra que entonces los dos errores son iguales.
:::pista
¿La exigencia se cancela al comparar dos trabajos?
:::
:::solución
El promedio del trabajo $p$ lleva la exigencia promedio de sus propios $m$ correctores, que no es la del trabajo de al lado. Al comparar dos trabajos esa parte no se cancela, y tiene varianza $\sigma_c^2/m$ en cada uno. El error para ordenar es entonces $(\sigma_c^2+\sigma_{pc}^2)/m$, el mismo que contra un mínimo. Por eso conviene que las mismas personas vean todos los trabajos, o repartirlos al azar y corregir la exigencia.
:::

## Cuándo no vale
- **Con dos o tres correctores,** la varianza entre ellos se estima muy mal. Sirve como orden de magnitud.
- **Una varianza puede salir negativa.** Se toma como cero y se anota.
- **Faltan otras fuentes.** El mismo alumno escribe distinto según el tema. Muchas veces varía más por la tarea que por el corrector, y conviene pedir dos textos cortos y no uno largo.
- **Si los correctores se ponen de acuerdo antes de entregar,** el acuerdo sale alto y no mide nada.

## En R
```r
x <- c(7,7,10, 7,10,13, 10,13,13, 13,14,15, 13,16,19)
d <- data.frame(x, p = gl(5, 3), c = gl(3, 1, 15))
cm <- anova(lm(x ~ p + c, d))[["Mean Sq"]]; cm                  # 30, 20 y 1.25
v <- c(p = (cm[1] - cm[3]) / 3, c = (cm[2] - cm[3]) / 5, pc = cm[3]); v
m <- c(1, 2, 3, 5)
round(v["p"] / (v["p"] + v["pc"] / m), 3)                       # para ordenar
round(v["p"] / (v["p"] + (v["c"] + v["pc"]) / m), 3)            # contra un mínimo
```

## Para el informe
"Con dos correctores por ensayo, el 79 % de la varianza de la nota viene del ensayo. Tres cuartas partes del error se deben a que unos correctores son más exigentes."

## Dónde leerlo
Las <a href="https://ncme.org/wp-content/uploads/2025/10/Introduction-to-Generalizability-Theory-Slides.pdf" target="_blank" rel="noreferrer">láminas de la NCME</a> traen todas las fórmulas con ejemplos. La <a href="https://en.wikipedia.org/wiki/Generalizability_theory" target="_blank" rel="noreferrer">Wikipedia</a> compara esta teoría con la fiabilidad clásica. En inglés.

## Explícalo sin mirar
1. Por qué la exigencia de un corrector no estorba al ordenar.
1. Por qué sí estorba cuando hay una nota mínima.
1. Qué se hace si casi todo el error es exigencia.
:::modelo Por qué sí estorba cuando hay una nota mínima.
La nota mínima es un número fijo. Un corrector exigente baja a todos sus trabajos, y algunos caen por debajo de ese número sin ser peores. Al ordenar no pasa, porque bajan todos juntos. Contra un mínimo no hay con qué compensarlo.
- El mínimo no se mueve con el corrector.
- La exigencia baja a todos sus trabajos por igual.
- Al ordenar se cancela, contra un mínimo no.
falta | Que con más correctores la exigencia se promedia.
:::
