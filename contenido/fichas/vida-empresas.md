---
en: business survival rate
simbolos: ["a", "b", "c"]
alias: [supervivencia de empresas, mortalidad empresarial, demografía empresarial, altas y bajas de empresas, cierre de negocios, emprendimientos que fracasan]
preguntas: ["¿Cuántos negocios cierran en los primeros años?", "¿De cada cien empresas nuevas cuántas quedan?"]
respuesta: "Se sigue a las empresas que nacieron un mismo año. Se multiplica la parte que pasa cada año. Dividir los cierres entre las aperturas de hoy no sirve."
formula: |
  $$\text{viven a los 3 años}=\n{1}{a}\cdot\n{2}{b}\cdot\n{3}{c}$$
  1 abajo | pasan el primer año
  2 arriba | de esas, pasan el segundo
  3 abajo | de esas, pasan el tercero
  lee | la parte que vive a los tres años es la que pasa el primero, por la que de esas pasa el segundo, por la que de esas pasa el tercero.
figura: vida-empresas
confunde:
  - [supervivencia, "**\"Abrieron 100 mil empresas y cerraron 57 mil: fracasa el 57 %.\"** Es falso. Las que cerraron este trimestre no son las que abrieron este trimestre."]
---
## La idea
Un programa apoya negocios nuevos y al tercer año sigue abierto el 60 %. ¿Es un logro? Hay que saber cuántos quedarían sin apoyo.

En Estados Unidos se siguió a los locales que abrieron en 2013:

| Años | 1 | 2 | 3 | 5 | 10 |
|---|--:|--:|--:|--:|--:|
| Siguen abiertos | 80 % | 69 % | 61 % | 51 % | 35 % |

**El riesgo baja con la edad.** En el primer año cierra uno de cada cinco. Entre los que llegaron al cuarto, en el quinto cierra menos de uno de cada diez.

En el Perú no se halló una serie oficial que siga así a cada grupo. Se repite que solo 3 de cada 10 llegan al tercer año, y la cifra viene de un gremio. Lo que publica el INEI es otra cosa: **cuántas se abren y se cierran.** De julio a setiembre de 2026 hubo 90 628 altas y 51 815 bajas, sobre 3.4 millones de empresas.

*Una baja no siempre es un fracaso.* También lo es fusionarse, jubilarse o suspender la actividad un tiempo.

## Un ejemplo resuelto
Negocios inventados: 80 % pasa el primer año, 85 % de esos pasa el segundo y 90 % de esos, el tercero.
:::anota
$$\n{1}{0.80}\cdot\n{2}{0.85}\cdot\n{3}{0.90}=0.612$$
1 abajo | de los que abrieron
2 arriba | de los que quedaban
3 abajo | de los que quedaban
:::
De 1000 quedan **612.** Un programa que empieza con negocios que ya tienen un año partiría de $0.85\cdot0.90=0.765$ dos años después. Compararlo con el 61 % lo haría ver bien sin haber hecho nada.

## Problemas
### Bodegas nuevas
El 70 % de las bodegas nuevas pasa el primer año, y de esas el 80 % pasa el segundo. De 500, ¿cuántas siguen a los dos años?
:::respuesta 280
Correcto.
:::
:::si 400
Aplicaste solo el segundo año.
:::
:::si 250
Restaste los cierres de los dos años. El 20 % es de las que quedaban.
:::
:::pista
¿Cuántas quedan tras el primer año?
:::
:::solución
$500\cdot0.7\cdot0.8=280$.
:::
### Un año más
De 100 empresas, 55 llegan al cuarto año y 50.6 al quinto. Entre las que llegaron al cuarto, ¿qué porcentaje cierra en el quinto?
:::respuesta 8
Correcto.
:::
:::si 4.4
Es sobre las 100 del inicio. Aquí la base son 55.
:::
:::si 49.4
Es todo lo que cerró en cinco años.
:::
:::pista
¿Cuántas cerraron de 55?
:::
:::solución
$(55-50.6)/55=0.08$.
:::
### Incubadora orgullosa
Una incubadora dice que 90 % de sus negocios sigue abierto a los tres años. Acepta 1 de cada 20 que postulan. ¿Qué se concluye?
:::opciones
- Poco: eligió a los mejores :: Correcto. Habría que compararlos con postulantes parecidos que quedaron fuera por poco.
- Que triplica la supervivencia :: Compara negocios elegidos con negocios cualquiera.
- Que la cifra es falsa :: Puede ser verdadera y no medir su aporte.
:::
:::pista
¿Cómo eran esos negocios antes de entrar?
:::
:::solución
La primera. La línea de corte del puntaje ayuda: ver [[adicionalidad]].
:::

## Cuándo no vale
- **Sin saber cuándo cerraron.** Muchas dejan de operar y no lo informan. El registro las cuenta vivas.
- **Negocios informales.** No figuran en ningún padrón y suelen durar menos.
- **Durar no es ganar.** Hay negocios que siguen abiertos porque su dueño no halló empleo.

## Para el informe
:::anota
"De los negocios que abrieron en 2023, {1:61 % seguía activo a los tres años}. {2:Activo significa que declaró ventas en los últimos doce meses}."
1 arriba | un mismo grupo, seguido
2 abajo | qué se entiende por seguir vivo
:::

## Dónde leerlo
- Oficina de Estadísticas Laborales de Estados Unidos, <a href="https://www.bls.gov/opub/ted/2024/34-7-percent-of-business-establishments-born-in-2013-were-still-operating-in-2023.htm" target="_blank" rel="noreferrer">locales abiertos en 2013</a>, en inglés.
- INEI, <a href="https://www.inei.gob.pe/media/MenuRecursivo/boletines/demografia-empresarial-en-el-peru-iii-trimestre-2026.pdf" target="_blank" rel="noreferrer">demografía empresarial, tercer trimestre de 2026</a>.
- Gestión, <a href="https://gestion.pe/economia/dos-de-tres-familias-tienen-empresas-cuantas-esquivan-el-umbral-de-la-muerte-de-3-anos-y-como-noticia/" target="_blank" rel="noreferrer">empresas que pasan los tres años</a>. Es la opinión de un gremio, sin el cálculo.
