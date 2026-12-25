---
en: safely managed water, chained percentages
simbolos: ["a", "c"]
alias: [cloro residual, agua con cloro, acceso a agua, red pública, agua potable, calidad del agua, cobertura de agua]
preguntas: ["¿Cuánta gente toma agua con cloro en el Perú?", "¿Tener caño es tener agua segura?"]
respuesta: "Tener red no es tener agua segura. De cada 100 personas, 90 usan red pública y unas 37 reciben cloro suficiente. En el campo son cerca de 4."
formula: |
  $$\text{segura}=\n{1}{a}\cdot\n{2}{c}$$
  1 abajo | parte de la gente con red pública
  2 arriba | de ellos, parte con cloro suficiente
  lee | la parte con agua segura es la que tiene red, por la que recibe cloro suficiente entre quienes tienen red.
figura: agua-segura
confunde:
  - [cobertura, "**\"El 40 % de los peruanos tiene agua con cloro.\"** Es falso. Es el 40 % de quienes usan red pública. Sobre toda la población es menos."]
---
## La idea
"Cobertura de agua de 90 %" suena a problema resuelto. Conviene preguntar qué sale del caño. El INEI mide el **cloro** en las casas: hacen falta al menos 0.5 miligramos por litro para que el agua llegue protegida.

| Octubre de 2023 a setiembre de 2024 | País | Ciudad | Campo |
|---|--:|--:|--:|
| Usa red pública | 90.4 % | 93.2 % | 78.7 % |
| De ellos, con cloro suficiente | 40.4 % | 47.7 % | 4.7 % |

**La segunda fila habla solo de quienes están en la primera.** Para saber cuántos de toda la población reciben agua con cloro, se multiplican.

En el campo el problema ya no es tanto el tubo. Es que nadie clora: falta quien compre el cloro, lo ponga cada semana y cobre una cuota.

## Un ejemplo resuelto
Para todo el país:
:::anota
$$\n{1}{0.904}\cdot\n{2}{0.404}\approx\n{3}{0.37}$$
1 arriba | con red pública
2 abajo | con cloro, entre los de red
3 arriba | de toda la población
:::
En el campo, $0.787\cdot0.047\approx0.037$: **menos de 4 de cada 100.** Un proyecto que solo tienda tubos subiría la primera fila y casi no movería el resultado.

## Problemas
### Distrito rural
En un distrito, 80 % usa red pública y 25 % de ellos recibe cloro suficiente. ¿Qué porcentaje de todos tiene agua con cloro?
:::respuesta 20
Correcto.
:::
:::si 25
Es entre quienes tienen red. Falta contar a los que no.
:::
:::si 55
Restaste. Se multiplica una parte de otra parte.
:::
:::pista
25 % de 80.
:::
:::solución
$0.8\cdot0.25=0.2$.
:::
### Personas sin agua segura
Un pueblo tiene 2000 personas. El 90 % usa red y el 40 % de ellas recibe cloro suficiente. ¿Cuántas personas no tienen agua con cloro?
:::respuesta 1280
Correcto.
:::
:::si 1200
Aplicaste 60 % a todo el pueblo. El 40 % es solo entre los de red.
:::
:::si 720
Son las que sí tienen.
:::
:::pista
Primero, ¿cuántas sí tienen?
:::
:::solución
$2000\cdot0.9\cdot0.4=720$. Faltan $2000-720=1280$.
:::
### Dónde invertir
En una zona, 95 % tiene red y 5 % de ellos recibe cloro. Hay dinero para una cosa. ¿Cuál mueve más el agua segura?
:::opciones
- Clorar y mantener el sistema que ya existe :: Correcto. Si la mitad de los de red recibiera cloro, se pasaría de 5 a 47 de cada 100.
- Llevar red al 5 % que falta :: Subiría la cobertura y casi nada el agua segura.
- Da igual :: Los dos números están muy lejos entre sí.
:::
:::pista
¿Cuál de los dos números está más lejos de 100?
:::
:::solución
La primera. El eslabón más débil es el cloro.
:::

## Cuándo no vale
- **Un día no es todos los días.** El cloro se mide cuando llega el encuestador. Ayer pudo no haber.
- **Cloro no es todo.** No quita arsénico ni plomo, que hay en algunas zonas.
- **No se multiplica cualquier porcentaje.** Las horas de servicio están en otra pregunta. Para juntarla hay que volver a la base.

## Para el informe
:::anota
"El 90 % usa red pública. {1:Entre ellos, 40 % recibe cloro suficiente}. {2:Eso es cerca de 37 % de toda la población}."
1 arriba | de quién es el porcentaje
2 abajo | la cifra que falta en casi todo informe
:::

## Dónde leerlo
- INEI, <a href="https://www.inei.gob.pe/media/MenuRecursivo/boletines/boletin_agua_2024.pdf" target="_blank" rel="noreferrer">boletín sobre agua y saneamiento, 2024</a>. Cifras preliminares.
