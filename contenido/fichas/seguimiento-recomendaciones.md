---
en: management response, recommendation follow-up
simbolos: ["h", "R"]
alias: [seguimiento de recomendaciones, respuesta de la gerencia, plan de acción, tasa de cumplimiento, management response, action plan, follow-up of recommendations]
preguntas: ["¿Cuántas recomendaciones se cumplen?", "¿Cómo escribo una recomendación que alguien aplique?"]
respuesta: "Se anota si cada recomendación se aceptó, quién responde y para cuándo. La tasa se calcula sobre todas, también las rechazadas y las que nadie contestó."
formula: |
  $$\text{tasa}=\frac{\n{1}{h}}{\n{2}{R}}$$
  1 arriba | cumplidas y comprobadas
  2 abajo | todas las que se hicieron
  lee | la tasa de cumplimiento son las recomendaciones cumplidas, divididas entre todas las que se hicieron.
figura: seguimiento-recomendaciones
confunde:
  - [hallazgos, "**\"Cuantas más recomendaciones, más útil el informe.\"** Es falso. Con muchas, nadie sabe por dónde empezar. La otra ficha enseña de dónde sale una recomendación. Esta, qué pasa con ella después."]
  - [tablero, "Un tablero sigue cómo va el programa. Esto sigue lo que se prometió cambiar."]
---
## La idea
El informe se entrega, se agradece y se archiva. Un año después nadie recuerda qué recomendaba. **Lo que se mide no es si el informe gustó, sino qué cambió.**

Un organismo de Naciones Unidas revisó las suyas. Entre 2018 y 2023 recibió **830 recomendaciones**. En abril de 2024, 282 estaban cumplidas: **el 34 %**. De las que seguían abiertas, siete de cada diez ya habían pasado su fecha. En 150 casos nadie dijo siquiera si aceptaba.

Tres cosas aparecían detrás: cambios de personal que dejaban la recomendación sin dueño, un solo control al año y demasiadas por informe. La oficina pasó de cerca de ocho a cerca de cinco por informe.

**Una recomendación que se puede seguir dice cuatro cosas:**

| Qué | Débil | Mejor |
|:--|:--|:--|
| Acción | Fortalecer la supervisión | Visitar cada escuela una vez por bimestre |
| Responsable | La institución | La jefa de supervisión |
| Fecha | A la brevedad | 30 de junio |
| Prueba | | Registro de visitas firmado |

**Y pide una respuesta por escrito:** aceptada, aceptada en parte o rechazada, con el motivo. Un rechazo explicado vale más que un silencio.

En la cuenta, $h$ son las cumplidas y $R$ todas las que se hicieron.

## Un ejemplo resuelto
Un informe con 20 recomendaciones, un año después. Los datos son inventados.

| Estado | Cantidad |
|:--|--:|
| Cumplidas, con prueba | 6 |
| En curso, dentro de plazo | 5 |
| Vencidas | 4 |
| Rechazadas, con motivo | 2 |
| Sin respuesta | 3 |

:::anota
$$\frac{\n{1}{6}}{\n{2}{20}}=\n{3}{30\,\%}$$
1 arriba | solo las que tienen prueba
2 abajo | todas
3 arriba | la tasa
:::
La institución podría informar $6/10=60\,\%$, contando solo las cumplidas y las vencidas. Es otra pregunta. Si se usa, se dice con qué se calculó.

**Lo urgente no es la tasa.** Son las 3 sin respuesta y las 4 vencidas: siete conversaciones pendientes, cada una con un nombre.

## Problemas
### Tasa de cumplimiento
De 40 recomendaciones se rechazaron 5, se cumplieron 12 y 23 siguen en curso. ¿Cuál es la tasa de cumplimiento, en porcentaje?
:::respuesta 30 0.1 %
Correcto.
:::
:::si 34.3
Dejaste fuera las rechazadas. Sirve como dato aparte, si se aclara.
:::
:::si 42.5
Contaste las rechazadas como cumplidas.
:::
:::pista
Entre todas.
:::
:::solución
$12/40=0.30$.
:::
### Menos y mejores
Con 8 recomendaciones se cumple el 25 %. Con 4 bien elegidas, el 75 %. ¿Cuántas más se cumplen con 4?
:::respuesta 1
Correcto: 3 contra 2.
:::
:::si 50
Es la diferencia entre las tasas. Se pide la cantidad de recomendaciones.
:::
:::si 3
Son las que se cumplen con 4. Falta restar las 2 de antes.
:::
:::pista
Calcula cuántas se cumplen en cada caso.
:::
:::solución
$4\cdot0.75-8\cdot0.25=3-2=1$.
:::
### La mejor redacción
¿Cuál se podrá comprobar dentro de seis meses?
:::opciones
- "La oficina de compras publica cada mes la lista de pedidos atrasados, desde marzo" :: Correcto. Tiene responsable, acción, fecha y una prueba que cualquiera puede ver.
- "Se recomienda mejorar la gestión de compras" :: Nadie sabrá si se cumplió.
- "La institución debería evaluar la posibilidad de revisar sus procesos" :: Se cumple con una reunión.
:::
:::pista
¿Qué documento mirarías para saber si se hizo?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Una tasa alta puede venir de recomendaciones fáciles.** Mira también cuántas eran importantes.
- **Rechazar puede estar bien.** Quien dirige sabe cosas que el evaluador no sabe. Por eso se pide el motivo.
- **Cumplir no es mejorar.** Se hizo lo recomendado. Si el problema bajó es otra pregunta.

## Para el informe
:::anota
"De las 20 recomendaciones de 2025, {1:6 están cumplidas y comprobadas}. {2:Cuatro vencieron y tres no tuvieron respuesta}. {3:Proponemos cinco nuevas, cada una con responsable y fecha}."
1 arriba | con prueba
2 abajo | lo que hay que conversar
3 abajo | menos y más claras
:::

## Dónde leerlo
- ONUDI, 2024, revisión del estado de sus recomendaciones, planes de acción y lecciones, en inglés. Está en el <a href="https://downloads.unido.org/ot/35/67/35675134/Review%20report%20on%20Status%20of%20evaluation%20recommendations,%20management%20action%20plans,%20and%20lessons%20learned.pdf" target="_blank" rel="noreferrer">archivo de su oficina de evaluación</a>.
