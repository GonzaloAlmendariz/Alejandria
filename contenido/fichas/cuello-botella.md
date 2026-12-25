---
en: bottleneck analysis, process capacity
alias: [cuello de botella, capacidad de un proceso, etapa más lenta, restricción, teoría de restricciones, bottleneck, throughput, theory of constraints]
preguntas: ["¿Qué etapa está atrasando todo?", "¿Dónde pongo a la persona nueva?", "Contratamos más gente y no se atiende a más, ¿por qué?"]
respuesta: "Un proceso avanza al ritmo de su etapa más lenta. Mejorar cualquier otra solo hace que la gente espere en un lugar distinto."
formula: |
  $$\text{capacidad}=\min_i\frac{\n{1}{c_i}}{\n{2}{t_i}}$$
  1 arriba | personas que atienden en esa etapa
  2 abajo | lo que tarda cada atención
  lee | la capacidad es la menor, entre todas las etapas, del número de personas que atienden entre lo que tarda cada una.
figura: cuello-botella
confunde:
  - [ruta-critica, "Allí se busca la cadena que fija cuándo termina un proyecto, que se hace una vez. Aquí, la etapa que fija cuántos casos salen por hora, en algo que se repite."]
  - [colas, "**\"La etapa con más gente esperando es siempre la culpable.\"** Es falso. Puede ser que la de antes mande a todos juntos. Se confirma calculando la capacidad de cada una."]
---
## La idea
Un centro de salud contrata a un médico más. Al mes siguiente atiende a la misma cantidad de gente. El médico no trabaja mal: **los pacientes no le llegan**, porque se quedan en el triaje.

Cada etapa tiene una capacidad: cuántas personas puede atender por hora.

- $c_i$: **Las personas que atienden** en la etapa $i$.
- $t_i$: **Lo que tarda cada atención** en esa etapa, en horas.

La etapa con la capacidad más chica es el **cuello de botella** (*bottleneck*). Cómo se trabaja con él:

1. **Encontrarlo.** Se calcula la capacidad de cada etapa y se comprueba yendo a mirar.
1. **No perderle un minuto.** Que nunca espere un papel, una llave o un paciente. Que no haga tareas que otra persona puede hacer.
1. **Poner a las demás a su ritmo.** Mandarle más gente de la que atiende solo alarga la cola.
1. **Agregarle capacidad,** si lo anterior no bastó.
1. **Volver a buscar.** Ahora el cuello está en otra parte.

## Un ejemplo resuelto
Un centro de salud con cuatro etapas. Cifras inventadas.

| Etapa | Personas | Minutos | Capacidad por hora |
|:--|--:|--:|--:|
| Registro | 1 | 2 | 30 |
| Triaje | 1 | 5 | **12** |
| Consulta | 3 | 12 | 15 |
| Farmacia | 1 | 3 | 20 |

:::anota
$$\text{triaje: }\frac{\n{1}{1}\cdot60}{\n{2}{5}}=\n{3}{12}$$
1 arriba | una enfermera
2 abajo | minutos por paciente
3 arriba | la más chica de las cuatro
:::
El centro atiende **como máximo a 12 por hora**, aunque la consulta pueda con 15. Un cuarto médico subiría la consulta a 20 y no cambiaría nada.

Con una segunda enfermera, el triaje sube a 24 y el centro pasa a 15. Gana 3 por hora, no 12: ahora manda la consulta.

## Problemas
### La capacidad del proceso
Un trámite tiene tres etapas: recepción, con 2 personas y 6 minutos por caso; revisión, con 1 persona y 4 minutos; firma, con 3 personas y 15 minutos. ¿Cuántos casos por hora puede sacar?
:::respuesta 12
Correcto: manda la firma, aunque tenga más gente.
:::
:::si 15
Es la revisión. La firma es más lenta.
:::
:::si 47
Sumaste las tres. Cada caso tiene que pasar por todas.
:::
:::pista
Calcula personas por 60 entre minutos en cada etapa.
:::
:::solución
$2\cdot60/6=20$, $60/4=15$ y $3\cdot60/15=12$. La menor es 12.
:::
### Una persona más
En un trámite, la revisión puede con 15 casos por hora y la firma, con 3 personas que tardan 15 minutos cada una, con 12. Se agrega una persona a la firma. ¿Cuántos casos **más** por hora salen?
:::respuesta 3
Correcto. La firma sube a 16 y ahora manda la revisión, con 15.
:::
:::si 4
Es lo que subió la firma. Después de 15 ya no le llegan más casos.
:::
:::si 1
La capacidad se compara con la de antes: 12, no 15.
:::
:::pista
¿Quién es el cuello después del cambio?
:::
:::solución
La firma pasa a $4\cdot60/15=16$. Sale el menor entre 15 y 16: $15-12=3$ más.
:::
### Acelerar la entrada
La directora compra un sistema que registra a los pacientes en la mitad del tiempo. El cuello está en la consulta. ¿Qué se verá?
:::opciones
- La misma cantidad de atendidos y más gente esperando la consulta :: Correcto. Se mudó la espera de la puerta al pasillo.
- Más pacientes atendidos por día :: Los atendidos dependen de la consulta, que no cambió.
- Menos tiempo total para cada paciente :: Lo que se gana en la entrada se espera más adelante.
:::
:::pista
¿Qué pasa con quienes llegan antes a la siguiente etapa?
:::
:::solución
La primera.
:::

## Cuándo no vale
- **Es un máximo.** En la práctica sale menos, porque los tiempos varían y hay ratos sin nadie: ve [[colas|espera y ocupación]].
- **El cuello cambia con la hora.** Por la mañana puede ser el registro y a mediodía, la farmacia.
- **Una misma persona en dos etapas** no puede estar en las dos. Su tiempo se reparte antes de hacer la cuenta.
- **Los tiempos declarados no sirven.** Se miden con reloj, varias veces y en días distintos.

## Para el informe
:::anota
"El centro atiende como máximo a 12 personas por hora, {1:lo que puede el triaje con una enfermera}. {2:Otro médico no cambiaría esa cifra}. Una segunda enfermera la llevaría a 15, y {3:a partir de ahí el límite sería la consulta}."
1 arriba | la etapa que manda
2 abajo | lo que no conviene hacer
3 abajo | hasta dónde sirve el cambio
:::

## Dónde leerlo
- NHS Lothian, <a href="https://static1.squarespace.com/static/56d4490107eaa0756af084ea/t/58dceae7579fb378e07bd9e7/1490873076275/Demand+And+Capacity+QIHC+version.pdf" target="_blank" rel="noreferrer">Demand and Capacity</a>, en inglés. Trae las definiciones de demanda, capacidad y cuello de botella que usa un sistema de salud.
