---
en: premortem
simbolos: ["a", "b", "c"]
alias: [premortem, pre-mortem, imaginar el fracaso, lista de riesgos, riesgos que nadie menciona, prospective hindsight]
preguntas: ["¿Cómo hago que el equipo diga lo que le preocupa?", "¿Cuántos riesgos nos faltan en la lista?"]
respuesta: "Antes de empezar se dice: el proyecto fracasó, ¿por qué? Cada quien escribe sus razones por separado. Si dos listas casi no coinciden, faltan muchos riesgos."
formula: |
  $$\text{total}\approx\frac{\n{1}{a}\cdot\n{2}{b}}{\n{3}{c}}$$
  1 arriba | riesgos del primer grupo
  2 arriba | riesgos del segundo grupo
  3 abajo | riesgos que están en las dos listas
  lee | el total de riesgos se estima con lo que halló un grupo, por lo que halló el otro, entre lo que hallaron los dos.
figura: fracaso-imaginado
confunde:
  - [matriz-riesgos, "**\"Nadie levantó la mano, así que no hay riesgos.\"** Es falso. En una reunión cuesta decir que el plan del jefe puede fallar. Aquí el fracaso ya se da por hecho y nadie queda mal."]
---
## La idea
En la reunión de inicio alguien pregunta "¿ven algún problema?" y nadie contesta. Dos meses después todos sabían que las tabletas no tenían señal en esa zona.

Gary Klein propone cambiar la pregunta. Toma menos de una hora:

1. Quien dirige dice: **"Pasó un año y el proyecto fue un desastre."**
1. Cada persona escribe sola todas las razones que se le ocurren, también las incómodas.
1. Se lee una razón por persona, dando la vuelta, hasta acabarlas. Empieza quien dirige.
1. El equipo revisa la lista y cambia el plan.

**Dar el fracaso por hecho ayuda a encontrar causas.** Klein cita un estudio de 1989 en que imaginar que algo ya ocurrió subió 30 % la capacidad de dar con las razones correctas.

**¿Y cómo saber si falta mucho?** Se hacen dos grupos por separado y se comparan. Si casi todo lo de uno está en el otro, la lista está casi completa. Es la misma cuenta que se usa para [[captura|estimar una población]] y para calcular los errores que quedan en un programa de cómputo.

## Un ejemplo resuelto
Un grupo escribió 12 riesgos y el otro 10. Coinciden en 5:
:::anota
$$\frac{\n{1}{12\cdot10}}{\n{2}{5}}=\n{3}{24}$$
1 arriba | lo que halló cada grupo
2 abajo | los que aparecen dos veces
3 arriba | riesgos en total, más o menos
:::
Entre los dos grupos hay $12+10-5=17$ riesgos distintos. **Faltarían unos 7 que nadie escribió.** Conviene una ronda más, con alguien de fuera: un supervisor de campo o un cliente anterior.

## Problemas
### Total de riesgos
Dos grupos escribieron 15 y 8 riesgos, y coinciden en 6. ¿Cuántos hay en total, según la cuenta?
:::respuesta 20
Correcto.
:::
:::si 17
Son los que ya están escritos. La cuenta estima también los que faltan.
:::
:::si 23
Sumaste las listas y contaste dos veces los repetidos.
:::
:::pista
Multiplica los dos y divide entre los que coinciden.
:::
:::solución
$15\cdot8/6=20$.
:::
### Riesgos que faltan
Los grupos escribieron 9 y 10 riesgos, y solo coinciden en 3. ¿Cuántos riesgos faltarían por escribir?
:::respuesta 14
Correcto.
:::
:::si 30
Es el total estimado. Falta quitar los que ya están escritos.
:::
:::si 11
Restaste 19. Tres se contaron dos veces.
:::
:::pista
Primero el total, luego los que ya tienes.
:::
:::solución
Total: $9\cdot10/3=30$. Escritos: $9+10-3=16$. Faltan 14.
:::
### Quien habla primero
La gerenta cuenta en voz alta su mayor temor y después pide que cada uno escriba. ¿Qué cambia?
:::opciones
- Las listas se van a parecer más de lo debido :: Correcto. Todos escriben sobre lo que ella dijo, y la cuenta creerá que la lista está completa.
- Nada, todos escriben igual :: Escuchar una idea antes mueve lo que uno escribe.
- Saldrán más riesgos distintos :: Suele pasar lo contrario: se copian.
:::
:::pista
¿Qué pasa con los que coinciden?
:::
:::solución
La primera. Coincidir vale como señal solo si cada quien pensó por su cuenta. Primero se escribe, después se habla.
:::

## Cuándo no vale
- **Si los grupos piensan igual.** Coinciden mucho y la cuenta se queda corta. Conviene mezclar oficios.
- **Con listas cortas.** Si coinciden en uno o dos riesgos, el total cambia muchísimo por uno más.
- **Si nadie cambia el plan.** La lista sola no evita nada. Cada riesgo importante necesita una persona y una fecha.

## Para el informe
:::anota
"Se identificaron {1:17 riesgos en dos grupos separados}. Por lo que coinciden, {2:podrían faltar unos 7}, y se revisará con el equipo de campo."
1 arriba | cómo se obtuvieron
2 abajo | una guía, no una medida exacta
:::

## Dónde leerlo
- Klein (2007), <a href="https://comprobo24.github.io/assignments/performing_a_project_premortem.pdf" target="_blank" rel="noreferrer">Performing a Project Premortem</a>, en inglés.
- <a href="https://ehealthinformation.ca/web/default/files/wp-files/isern-98-11.pdf" target="_blank" rel="noreferrer">Informe sobre captura y recaptura con revisores</a>, 1998, en inglés. Aplica la cuenta a errores de programas. Se leyó en parte. Usarla con riesgos es una adaptación de esta ficha.
