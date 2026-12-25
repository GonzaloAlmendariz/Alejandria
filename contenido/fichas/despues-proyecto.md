---
en: sustainability after exit, ex-post evaluation
simbolos: ["r", "t"]
alias: [sostenibilidad, qué queda después del proyecto, evaluación ex post, estrategia de salida, sustainability, ex-post evaluation, exit strategy]
preguntas: ["¿Qué queda de un proyecto cuando se va el financiamiento?", "¿Cómo se evalúa la sostenibilidad?"]
respuesta: "Se vuelve dos o tres años después y se cuenta qué sigue funcionando. Los buenos resultados al cierre no predicen lo que queda."
formula: |
  $$\text{siguen}=\n{1}{r}^{\n{2}{t}}$$
  1 abajo | parte que sigue de un año al otro
  2 arriba | años desde el cierre
  lee | la parte que sigue en pie es la que pasa cada año, multiplicada por sí misma tantas veces como años.
figura: despues-proyecto
confunde:
  - [duracion-efecto, "Esa sigue a personas: si lo que ganaron les dura. Esta sigue a lo que el proyecto dejó: un comité, un pozo, un servicio."]
  - [criterios-evaluacion, "**\"Firmaron un convenio, así que es sostenible.\"** Es falso que alcance. En la otra ficha la sostenibilidad es uno de seis criterios. Aquí se dice qué mirar para juzgarla."]
---
## La idea
Al cerrar un proyecto hay 100 comités de agua funcionando. El informe dice "sostenible", porque los comités tienen acta y directiva. Tres años después nadie volvió a contar.

Si cada año sigue en pie el 90 % de los comités, a los cinco años quedan 59 de 100:
:::anota
$$\n{1}{0.9}^{\n{2}{5}}=0.59$$
1 abajo | pasa nueve de cada diez, cada año
2 arriba | cinco años
:::
Se usan $r$, la parte que pasa de un año al siguiente, y $t$, los años.

**Qué hace que algo siga.** Un estudio volvió a proyectos de alimentación en Bolivia, Honduras, India y Kenia, dos o tres años después de cerrar. Lo que seguía tenía estas tres cosas desde antes del cierre:

1. **Recursos.** De dónde sale el dinero cuando ya no hay proyecto: una cuota, un presupuesto, una venta.
2. **Capacidad.** Alguien sabe hacerlo y puede enseñárselo a otro.
3. **Motivación.** A quien lo hace le conviene seguir.

Casi siempre ayudó una cuarta: un **vínculo** con una institución que se queda, como la posta o el municipio.

**El regalo que después falta.** Las madres iban al control de crecimiento porque se entregaban alimentos. Al terminar la entrega, en Kenia y Honduras dejaron de ir. Lo gratuito durante el proyecto puede quitar la motivación de después.

**Lo logrado al cierre no predice.** En ese estudio, algunos de los mejores resultados al cierre fueron los que más cayeron.

## Un ejemplo resuelto
Dos años después de cerrar, se visitan 60 comités de agua elegidos al azar. Cifras inventadas:

| Cómo quedó al cierre | Visitados | Siguen |
|:--|--:|--:|
| Cobra cuota y tiene quien repare | 30 | 27 |
| Le falta una de las dos | 30 | 12 |

Siguen 39 de 60, el 65 %. Entre los que tenían las dos cosas, el 90 %. Entre los demás, el 40 %.

**Qué decir.** No prueba que la cuota sea la causa: los comités más unidos también cobran mejor. Aun así, da una regla para el próximo proyecto. Ninguna obra se entrega hasta que el comité haya cobrado y reparado solo durante seis meses.

## Problemas
### Lo que queda en tres años
Cada año sigue funcionando el 80 % de los pozos. ¿Qué parte funciona a los tres años?
:::respuesta 0.512
Correcto: cerca de la mitad.
:::
:::si 0.4
Restaste 20 puntos cada año. Cada pérdida es el 20 % de los que quedaban.
:::
:::si 0.8
Eso es después de un año.
:::
:::pista
$0.8\cdot0.8\cdot0.8$.
:::
:::solución
$0.8^3=0.512$.
:::
### El ritmo de cada año
A los dos años siguen 49 de 100 huertos. Si cada año sigue la misma parte, ¿cuál es?
:::respuesta 0.7
Correcto: $0.7\cdot0.7=0.49$.
:::
:::si 0.49
Esa es la parte después de dos años.
:::
:::si 0.745
Repartiste la pérdida en dos mitades iguales. El segundo año se pierde sobre los que quedaban.
:::
:::pista
¿Qué número, multiplicado por sí mismo, da 0.49?
:::
:::solución
$\sqrt{0.49}=0.7$.
:::
### Juzgar antes de cerrar
Un proyecto termina en tres meses. ¿Qué evidencia de sostenibilidad vale más?
:::opciones
- Que los comités lleven medio año cobrando y reparando sin ayuda :: Correcto. Se vio funcionar sin el proyecto, aunque sea poco tiempo.
- Un acta donde se comprometen a seguir :: Dice lo que quieren hacer, no si pueden pagarlo.
- Que los resultados superaron la meta :: Lo logrado con apoyo no dice qué pasa sin él.
:::
:::pista
¿Cuál se parece más a lo que pasará después?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **El ritmo no es igual cada año.** Suele perderse más al principio. La cuenta sirve para hacerse una idea.
- **No todo debe durar.** Una ayuda de emergencia hace bien en terminar.
- **Que siga no dice que sirva.** Un comité puede reunirse y no dar agua. Se mira el servicio.
- **Sin comparación** no se sabe qué habría pasado sin proyecto. El estudio de los cuatro países tampoco la tenía.

## Para el informe
:::anota
"Dos años después del cierre {1:siguen funcionando 39 de 60 comités}. Entre los que {2:cobraban cuota y tenían quien repare, 27 de 30}. {3:Recomendamos entregar la obra solo tras seis meses de operación propia}."
1 arriba | contado en el campo
2 abajo | lo que distingue a los que siguen
3 abajo | qué hacer en el próximo
:::

## Dónde leerlo
- Universidad Tufts para USAID, 2015, <a href="https://2017-2020.usaid.gov/sites/default/files/documents/1866/FFP_Sustainability_Exit_Strategies_Study_Synthesis_Report_Dec2015_Final.pdf" target="_blank" rel="noreferrer">estudio de sostenibilidad y salida en cuatro países</a>, en inglés.
