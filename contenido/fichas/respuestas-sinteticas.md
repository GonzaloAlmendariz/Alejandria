---
en: synthetic respondents, silicon samples, large language models as respondents
simbolos: []
alias: [encuestados sintéticos, encuestas con inteligencia artificial, muestra sintética, ChatGPT como encuestado, silicon sampling, synthetic respondents, LLM survey]
preguntas: ["¿Puedo reemplazar una encuesta con respuestas de ChatGPT?", "¿Qué fallas tienen los encuestados sintéticos?"]
respuesta: "Son respuestas que un modelo de inteligencia artificial escribe como si fuera una persona. Los promedios pueden parecerse, pero varían muy poco y fallan en las relaciones."
formula: |
  $$k=\left(\frac{\n{1}{S}}{\n{2}{s}}\right)^2$$
  1 arriba | cuánto varía la gente
  2 abajo | cuánto varían las respuestas del modelo
  lee | el tamaño de muestra que hace falta es mayor por la razón de las desviaciones, al cuadrado.
figura: respuestas-sinteticas
confunde:
  - [datos-sinteticos, "**\"El promedio salió igual al de la encuesta: ya no hace falta la encuesta.\"** Es falso: puede acertar el promedio y fallar en quién piensa qué. En la otra ficha se imita una base real para proteger a sus personas. Aquí no hay ninguna persona detrás."]
---
## La idea
Se le escribe al modelo: "Eres una mujer de 45 años, con secundaria, que vive en una ciudad. Del 0 al 100, ¿qué opinas de...?". Se repite con miles de perfiles. **Sale una base que parece una encuesta, en una hora y por muy poco dinero.**

**Se comparó con encuestas de verdad.** Un equipo pidió a un modelo que contestara como los participantes de la gran encuesta electoral de Estados Unidos:

| Qué se miró | Qué pasó |
|:--|:--|
| Promedios | Cerca de los reales |
| Variación | La mitad: 16.1 puntos en lugar de 31.4 |
| Relaciones entre variables | El 48 % de los coeficientes salió distinto, y de esos, el 32 % con el signo al revés |
| Repetirlo tres meses después | Otros resultados, con las mismas instrucciones |

**Otro estudio llegó a algo parecido.** En una pregunta sobre igualdad de ingresos, con escala de 1 a 10, la gente promedió 4.94 y el modelo 5.83. Lo que variaban las respuestas era 2.84 y 1.25.

**Por qué varían poco.** El modelo escribe lo más típico de cada perfil. La gente de un mismo perfil piensa cosas distintas, y eso es justo lo que una encuesta mide.

**Para qué puede servir:** probar si una pregunta se entiende, ensayar el análisis antes del campo, preparar opciones de respuesta. **No sirve para decir qué piensa la gente.**

## Un ejemplo resuelto
Son datos inventados. Para planear un estudio se le pide al modelo 200 respuestas de satisfacción, de 0 a 100. La desviación es 10. En la gente es 25.

:::anota
$$k=\left(\frac{\n{1}{25}}{\n{2}{10}}\right)^2=6.25$$
1 arriba | la gente
2 abajo | el modelo
:::
**Quien planee con la desviación del modelo pedirá 100 entrevistas cuando hacen falta 625.**

**Más respuestas no dan más información.** Con 10 000 respuestas del modelo, el [[error-estandar|error estándar]] sale 0.1. Esa cifra solo dice con qué precisión se conoce al modelo.

## Problemas
### Entrevistas que faltan
El modelo da una desviación de 1.25 y la gente, de 2.84. Un cálculo con la del modelo pide 80 entrevistas. ¿Cuántas hacen falta de verdad? Redondea hacia arriba.
:::respuesta 413 1
Correcto.
:::
:::si 182
No elevaste al cuadrado la razón.
:::
:::si 80
Esa es con la variación del modelo.
:::
:::pista
$80\cdot(2.84/1.25)^2$.
:::
:::solución
$$80\cdot5.162=412.9$$
Se piden 413.
:::
### Coeficientes con signo contrario
De 100 coeficientes, 48 salieron distintos de los reales. De esos, el 32 % tenía el signo al revés. ¿Qué porcentaje del total tiene el signo al revés?
:::respuesta 15.4 0.1
Correcto. Casi uno de cada seis diría lo contrario de lo que pasa.
:::
:::si 32
Ese es el porcentaje entre los distintos.
:::
:::si 80
Sumaste. El segundo porcentaje es una parte del primero.
:::
:::pista
$0.48\cdot0.32$.
:::
:::solución
$$0.48\cdot0.32=15.4\,\%$$
:::
### Propuesta de un proveedor
Un proveedor ofrece "2000 encuestados sintéticos con margen de error de 2.2 %". ¿Qué se responde?
:::opciones
- Que ese margen no aplica, y se pide comparar con una encuesta real :: Correcto. El margen supone personas sorteadas. Aquí no hay ninguna.
- Que se aumente a 5000 para bajar el margen :: Se conocería mejor al modelo, no a la gente.
- Que se acepte si los promedios coinciden con el último censo :: El modelo pudo haber leído el censo. Falta ver si acierta en algo que no se ha publicado.
:::
:::pista
¿De dónde sale el margen de error de una encuesta?
:::
:::solución
La primera. La prueba útil compara las respuestas del modelo con las de una muestra sorteada, en preguntas nuevas.
:::

## Cuándo no vale
- **Los modelos cambian.** Lo que se midió con uno no vale para el siguiente. Se anota cuál se usó, la fecha y las instrucciones exactas.
- **Poblaciones de las que se escribe poco.** Los estudios citados son de Estados Unidos. Para una zona rural del Perú hay menos texto del que aprender, y no hay motivo para esperar algo mejor.
- **Como apoyo de una encuesta real.** Hay métodos que combinan muchas respuestas de un modelo con pocas de personas. Lo que da la seguridad ahí son las personas.
- **Para [[codificacion-automatica|clasificar textos]] de gente real** es otro uso: la respuesta la dio una persona y se puede revisar.

## En R
```r
(25 / 10)^2                                                    # 6.25
ceiling(80 * (2.84 / 1.25)^2)                                  # 413
set.seed(4); gente <- rnorm(400, 60, 25); modelo <- rnorm(400, 62, 10)
round(c(sd(gente), sd(modelo)) / sqrt(400), 1)                 # 1.2 y 0.5
```

## Para el informe
:::anota
"{1:Se usó un modelo de lenguaje solo para ensayar el cuestionario}. {2:Ninguna respuesta suya entra en los resultados}. {3:El anexo da el modelo, la fecha y las instrucciones}."
1 arriba | para qué se usó
2 abajo | lo que no se hizo
3 abajo | para poder repetirlo
:::

## Dónde leerlo
- <a href="https://www.cambridge.org/core/product/B92267DC26195C7F36E63EA04A47D2FE" target="_blank" rel="noreferrer">Bisbee y otros, respuestas sintéticas y encuestas de opinión, 2024</a>, abierto, en inglés. Promedios, variación, coeficientes y repetición en el tiempo.
- <a href="https://arxiv.org/html/2409.02601v3" target="_blank" rel="noreferrer">Comparación de ChatGPT con el censo y la Encuesta Mundial de Valores</a>, abierto, en inglés.
