'use strict';
const LEVELS = [{"name":["Primers passos","Primeros pasos","First steps"],"hint":["Afig dos blocs Avança.","Añade dos bloques Avanza.","Add two Move forward blocks."],"n":4,"variants":[{"start":[2,0],"dir":1,"goal":[2,2],"stations":[],"walls":[]}],"commands":["forward"],"required":[]},{"name":["Fins a l’estació","Hasta la estación","To the station"],"hint":["Repeteix Avança tres vegades.","Repite Avanza tres veces.","Move forward three times."],"n":5,"variants":[{"start":[4,1],"dir":0,"goal":[1,1],"stations":[],"walls":[]}],"commands":["forward"],"required":[]},{"name":["Gira a la dreta","Gira a la derecha","Turn right"],"hint":["Avança dues caselles, gira a la dreta i continua.","Avanza dos casillas, gira a la derecha y continúa.","Move two squares, turn right, then continue."],"n":5,"variants":[{"start":[4,0],"dir":0,"goal":[2,2],"stations":[],"walls":[]}],"commands":["forward","right"],"required":[]},{"name":["Gira a l’esquerra","Gira a la izquierda","Turn left"],"hint":["Mira la fletxa del tren abans de girar.","Mira la flecha del tren antes de girar.","Look at the train’s direction before turning."],"n":5,"variants":[{"start":[1,4],"dir":3,"goal":[3,2],"stations":[],"walls":[]}],"commands":["forward","left"],"required":[]},{"name":["Recull el paquet","Recoge el paquete","Collect the parcel"],"hint":["Passa pel paquet abans d’arribar a la bandera.","Pasa por el paquete antes de llegar a la bandera.","Visit the parcel before reaching the flag."],"n":5,"variants":[{"start":[4,1],"dir":0,"goal":[1,3],"stations":[[3,3]],"walls":[[2,1],[2,2]]}],"commands":["forward","left","right"],"required":[]},{"name":["El túnel","El túnel","The tunnel"],"hint":["Divideix el recorregut en trams rectes i girs.","Divide el recorrido en tramos rectos y giros.","Break the route into straight runs and turns."],"n":5,"variants":[{"start":[4,0],"dir":0,"goal":[3,4],"stations":[[1,2]],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[2,3],[3,1],[3,2],[3,3],[4,1],[4,2],[4,3],[4,4]]}],"commands":["forward","left","right"],"required":[]},{"name":["Dos encàrrecs","Dos recados","Two deliveries"],"hint":["Visita els dos paquets. Gira a l’esquerra després del primer.","Visita los dos paquetes. Gira a la izquierda tras el primero.","Visit both parcels. Turn left after the first."],"n":6,"variants":[{"start":[5,0],"dir":1,"goal":[2,5],"stations":[[5,2],[2,2]],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[2,0],[2,1],[3,0],[3,1],[3,3],[3,4],[3,5],[4,0],[4,1],[4,5],[5,3],[5,4],[5,5]]}],"commands":["forward","left","right"],"required":[]},{"name":["El ziga-zaga","El zigzag","The zigzag"],"hint":["Fes un gir cada vegada que el camí canvia.","Haz un giro cada vez que el camino cambia.","Turn whenever the path changes direction."],"n":6,"variants":[{"start":[5,1],"dir":0,"goal":[1,4],"stations":[[3,3],[1,3]],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[1,0],[1,1],[1,2],[1,5],[2,0],[2,1],[2,4],[2,5],[3,0],[3,4],[3,5],[4,0],[4,3],[4,4],[4,5],[5,0],[5,2],[5,3],[5,4],[5,5]]}],"commands":["forward","left","right"],"required":[]},{"name":["La gran volta","La gran vuelta","The long route"],"hint":["Compta les caselles de cada tram.","Cuenta las casillas de cada tramo.","Count the squares in each straight run."],"n":6,"variants":[{"start":[0,0],"dir":1,"goal":[5,5],"stations":[[0,3],[2,5]],"walls":[[0,4],[0,5],[1,0],[1,2],[1,4],[1,5],[2,0],[2,1],[2,2],[3,0],[3,1],[3,2],[3,3],[4,0],[4,1],[4,2],[4,3],[4,4],[5,0],[5,1],[5,2],[5,3],[5,4]]}],"commands":["forward","left","right"],"required":[]},{"name":["Ruta de La Panderola","Ruta de La Panderola","La Panderola route"],"hint":["Planifica primer tota la ruta i comprova els dos paquets.","Planifica primero toda la ruta y comprueba los dos paquetes.","Plan the whole route first and check both parcels."],"n":6,"variants":[{"start":[5,0],"dir":0,"goal":[5,5],"stations":[[3,3],[1,5]],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[1,0],[1,1],[1,2],[2,0],[2,2],[2,4],[4,1],[4,2],[4,4],[5,1],[5,2],[5,3],[5,4]]}],"commands":["forward","left","right"],"required":[]},{"name":["El primer bucle","El primer bucle","Your first loop"],"hint":["Crea un bucle de 5 repeticions amb un Avança dins.","Crea un bucle de 5 repeticiones con un Avanza dentro.","Make a loop of 5 repeats with one Move forward inside."],"n":6,"variants":[{"start":[5,0],"dir":1,"goal":[5,5],"stations":[],"walls":[]}],"commands":["forward","left","right","repeat"],"required":["repeat"]},{"name":["Dues rectes","Dos rectas","Two straight runs"],"hint":["Utilitza un bucle diferent per a cada tram.","Utiliza un bucle diferente para cada tramo.","Use a different loop for each straight run."],"n":6,"variants":[{"start":[5,0],"dir":0,"goal":[2,4],"stations":[[2,0]],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[2,5],[3,1],[3,2],[3,3],[3,4],[3,5],[4,1],[4,2],[4,3],[4,4],[4,5],[5,1],[5,2],[5,3],[5,4],[5,5]]}],"commands":["forward","left","right","repeat"],"required":["repeat"]},{"name":["L’escala","La escalera","The staircase"],"hint":["Quatre accions formen un patró: avança, dreta, avança, esquerra.","Cuatro acciones forman un patrón: avanza, derecha, avanza, izquierda.","Four actions make a pattern: move, right, move, left."],"n":7,"variants":[{"start":[6,0],"dir":0,"goal":[3,3],"stations":[[5,1],[4,2]],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[2,0],[2,1],[2,2],[2,3],[2,4],[2,5],[2,6],[3,0],[3,1],[3,4],[3,5],[3,6],[4,0],[4,3],[4,4],[4,5],[4,6],[5,2],[5,3],[5,4],[5,5],[5,6],[6,1],[6,2],[6,3],[6,4],[6,5],[6,6]]}],"commands":["forward","left","right","repeat"],"required":["repeat"]},{"name":["Patrons de via","Patrones de vía","Track patterns"],"hint":["Observa quin tram es repeteix tres vegades.","Observa qué tramo se repite tres veces.","Find the section that repeats three times."],"n":7,"variants":[{"start":[6,0],"dir":1,"goal":[3,6],"stations":[[5,2],[4,4]],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[2,0],[2,1],[2,2],[2,3],[2,4],[2,5],[2,6],[3,0],[3,1],[3,2],[3,3],[3,4],[3,5],[4,0],[4,1],[4,2],[4,3],[5,0],[5,1],[5,5],[5,6],[6,3],[6,4],[6,5],[6,6]]}],"commands":["forward","left","right","repeat"],"required":["repeat"]},{"name":["Hi ha un obstacle?","¿Hay un obstáculo?","Is there an obstacle?"],"hint":["Prova la condició: si hi ha obstacle, envolta’l per la dreta; si no, avança dos passos. El mateix programa ha de servir en els dos taulers.","Prueba la condición: si hay obstáculo, rodéalo por la derecha; si no, avanza dos pasos. El mismo programa debe servir en los dos tableros.","If blocked, go around to the right; otherwise move two steps. The same program must work on both boards."],"n":5,"variants":[{"start":[4,1],"dir":0,"goal":[2,1],"stations":[],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3],[1,4],[2,0],[2,3],[2,4],[3,0],[3,1],[3,3],[3,4],[4,0],[4,3],[4,4]]},{"start":[4,1],"dir":0,"goal":[2,1],"stations":[],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[1,0],[1,1],[1,2],[1,3],[1,4],[2,0],[2,2],[2,3],[2,4],[3,0],[3,2],[3,3],[3,4],[4,0],[4,2],[4,3],[4,4]]}],"commands":["forward","left","right","repeat","if"],"required":["if"]},{"name":["Desviament intel·ligent","Desvío inteligente","Smart diversion"],"hint":["En el tauler amb obstacle, rodeja’l per l’esquerra. Estalvia blocs amb bucles.","En el tablero con obstáculo, rodéalo por la izquierda. Ahorra bloques con bucles.","On the blocked board, go around to the left. Save blocks using loops."],"n":6,"variants":[{"start":[4,2],"dir":0,"goal":[1,2],"stations":[],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[1,0],[1,3],[1,4],[1,5],[2,0],[2,2],[2,3],[2,4],[2,5],[3,0],[3,2],[3,3],[3,4],[3,5],[4,0],[4,3],[4,4],[4,5],[5,0],[5,1],[5,2],[5,3],[5,4],[5,5]]},{"start":[4,2],"dir":0,"goal":[1,2],"stations":[],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[1,0],[1,1],[1,3],[1,4],[1,5],[2,0],[2,1],[2,3],[2,4],[2,5],[3,0],[3,1],[3,3],[3,4],[3,5],[4,0],[4,1],[4,3],[4,4],[4,5],[5,0],[5,1],[5,2],[5,3],[5,4],[5,5]]}],"commands":["forward","left","right","repeat","if"],"required":["repeat","if"]},{"name":["Decideix en ruta","Decide en ruta","Decide on the way"],"hint":["Avança primer i, després, comprova si el pas següent està bloquejat.","Avanza primero y, después, comprueba si el siguiente paso está bloqueado.","Move first, then check whether the next square is blocked."],"n":6,"variants":[{"start":[5,2],"dir":0,"goal":[1,2],"stations":[],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[1,0],[1,1],[1,4],[1,5],[2,0],[2,1],[2,2],[2,4],[2,5],[3,0],[3,1],[3,2],[3,4],[3,5],[4,0],[4,1],[4,4],[4,5],[5,0],[5,1],[5,3],[5,4],[5,5]]},{"start":[5,2],"dir":0,"goal":[1,2],"stations":[],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[1,0],[1,1],[1,3],[1,4],[1,5],[2,0],[2,1],[2,3],[2,4],[2,5],[3,0],[3,1],[3,3],[3,4],[3,5],[4,0],[4,1],[4,3],[4,4],[4,5],[5,0],[5,1],[5,3],[5,4],[5,5]]}],"commands":["forward","left","right","repeat","if"],"required":["repeat","if"]},{"name":["La primera funció","La primera función","Your first function"],"hint":["Escriu el patró a la pestanya Funció i crida’l dues vegades des del programa principal.","Escribe el patrón en la pestaña Función y llámalo dos veces desde el programa principal.","Write the pattern in Function, then call it twice from the main program."],"n":6,"variants":[{"start":[5,0],"dir":0,"goal":[3,2],"stations":[[4,1],[3,2]],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[2,0],[2,1],[2,2],[2,3],[2,4],[2,5],[3,0],[3,3],[3,4],[3,5],[4,2],[4,3],[4,4],[4,5],[5,1],[5,2],[5,3],[5,4],[5,5]]}],"commands":["forward","left","right","repeat","if","call"],"required":["call"]},{"name":["Una funció reutilitzable","Una función reutilizable","Reusable function"],"hint":["La funció fa dos passos, gira, avança i recupera la direcció. Crida-la tres vegades amb un bucle.","La función da dos pasos, gira, avanza y recupera la dirección. Llámala tres veces con un bucle.","The function moves two steps, turns, moves, and restores direction. Call it three times in a loop."],"n":7,"variants":[{"start":[6,0],"dir":1,"goal":[3,6],"stations":[[5,2],[4,4]],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[0,6],[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[1,6],[2,0],[2,1],[2,2],[2,3],[2,4],[2,5],[2,6],[3,0],[3,1],[3,2],[3,3],[3,4],[3,5],[4,0],[4,1],[4,2],[4,3],[5,0],[5,1],[5,5],[5,6],[6,3],[6,4],[6,5],[6,6]]}],"commands":["forward","left","right","repeat","if","call"],"required":["repeat","call"]},{"name":["Missió Panderobot","Misión Panderobot","Panderobot mission"],"hint":["Crea una funció que avance si pot o es desvie a la dreta si troba un obstacle. Repeteix la crida quatre vegades.","Crea una función que avance si puede o se desvíe a la derecha si encuentra un obstáculo. Repite la llamada cuatro veces.","Create a function that moves forward if clear or detours right if blocked. Repeat the call four times."],"n":6,"variants":[{"start":[5,1],"dir":0,"goal":[2,2],"stations":[[4,2]],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[2,0],[2,1],[2,3],[2,4],[2,5],[3,0],[3,1],[3,3],[3,4],[3,5],[4,0],[4,3],[4,4],[4,5],[5,0],[5,2],[5,3],[5,4],[5,5]]},{"start":[5,1],"dir":0,"goal":[2,2],"stations":[[4,2]],"walls":[[0,0],[0,1],[0,2],[0,3],[0,4],[0,5],[1,0],[1,1],[1,2],[1,3],[1,4],[1,5],[2,0],[2,1],[2,3],[2,4],[2,5],[3,0],[3,1],[3,3],[3,4],[3,5],[4,0],[4,1],[4,3],[4,4],[4,5],[5,0],[5,3],[5,4],[5,5]]}],"commands":["forward","left","right","repeat","if","call"],"required":["repeat","if","call"]}];
const DIRS = [[-1,0],[0,1],[1,0],[0,-1]];
const ARROWS = ['↑','→','↓','←'];
const SYMBOLS = {forward:'↑',left:'↶',right:'↷',repeat:'↻',if:'◇',call:'ƒ'};
const I18N = {
 subtitle:['Programa el tren de La Panderola','Programa el tren de La Panderola','Program La Panderola’s train'],
 language:['Idioma','Idioma','Language'],
 navigation:['Navegació','Navegación','Navigation'],levelsLabel:['Nivells','Niveles','Levels'],programGroup:['Programa','Programa','Program'],paletteLabel:['Blocs','Bloques','Blocks'],clearFn:['Esborra la funció','Borra la función','Clear function'],
 progress:['{0} de 20 reptes resolts','{0} de 20 retos resueltos','{0} of 20 challenges completed'],
 sequence:['Seqüències','Secuencias','Sequences'],route:['Recorreguts','Recorridos','Routes'],
 loops:['Bucles','Bucles','Loops'],conditions:['Condicionals','Condicionales','Conditionals'],functions:['Funcions','Funciones','Functions'],
 level:['Nivell {0}: {1}','Nivel {0}: {1}','Level {0}: {1}'],
 goal:['Meta','Meta','Finish'],wall:['Obstacle','Obstáculo','Obstacle'],parcel:['Paquet','Paquete','Parcel'],
 objective:['Arriba a la bandera.','Llega a la bandera.','Reach the flag.'],
 collect:['Recull tots els paquets abans d’arribar a la bandera.','Recoge todos los paquetes antes de llegar a la bandera.','Collect every parcel before reaching the flag.'],
 both:['El mateix programa ha de funcionar en els dos taulers.','El mismo programa debe funcionar en los dos tableros.','The same program must work on both boards.'],
 needRepeat:['Utilitza un bucle.','Utiliza un bucle.','Use a loop.'],
 needIf:['Utilitza un condicional que prenga decisions diferents.','Utiliza un condicional que tome decisiones distintas.','Use a conditional that makes different decisions.'],
 needCall:['Crida la funció almenys dues vegades.','Llama a la función al menos dos veces.','Call the function at least twice.'],
 board:['Tauler de joc','Tablero de juego','Game board'],case:['Tauler {0}','Tablero {0}','Board {0}'],caseCount:['Prova {0}/{1}','Prueba {0}/{1}','Test {0}/{1}'],
 location:['Fila {0}, columna {1} · Direcció: {2} · Paquets {3}/{4}','Fila {0}, columna {1} · Dirección: {2} · Paquetes {3}/{4}','Row {0}, column {1} · Heading: {2} · Parcels {3}/{4}'],
 north:['nord','norte','north'],east:['est','este','east'],south:['sud','sur','south'],west:['oest','oeste','west'],
 tile:['Fila {0}, columna {1}, {2}','Fila {0}, columna {1}, {2}','Row {0}, column {1}, {2}'],
 clearTile:['casella lliure','casilla libre','clear square'],visited:['casella visitada','casilla visitada','visited square'],train:['tren cap a {0}','tren hacia {0}','train facing {0}'],collected:['paquet recollit','paquete recogido','parcel collected'],
 run:['▶ Executa','▶ Ejecuta','▶ Run'],step:['↦ Pas a pas','↦ Paso a paso','↦ Step'],pause:['Ⅱ Pausa','Ⅱ Pausa','Ⅱ Pause'],reset:['↺ Reinicia','↺ Reinicia','↺ Reset'],hint:['💡 Pista','💡 Pista','💡 Hint'],next:['Següent repte →','Siguiente reto →','Next challenge →'],
 editor:['El teu programa','Tu programa','Your program'],main:['Principal','Principal','Main'],fn:['Funció','Función','Function'],blocks:['{0} blocs','{0} bloques','{0} blocks'],addTo:['Afig blocs a: {0}','Añade bloques a: {0}','Add blocks to: {0}'],root:['Torna a l’inici','Volver al inicio','Back to top level'],
 forward:['Avança','Avanza','Forward'],left:['Esquerra','Izquierda','Left'],right:['Dreta','Derecha','Right'],repeat:['Repeteix','Repite','Repeat'],if:['Si obstacle','Si obstáculo','If blocked'],call:['Crida funció','Llama función','Call function'],
 repeatCount:['Repeteix {0} vegades','Repite {0} veces','Repeat {0} times'],times:['Nombre de repeticions','Número de repeticiones','Number of repetitions'],
 repeatBody:['Interior del bucle','Interior del bucle','Loop body'],ifTrue:['Si hi ha obstacle','Si hay obstáculo','If blocked'],ifFalse:['Si no hi ha obstacle','Si no hay obstáculo','Otherwise'],
 addHere:['＋ Afig ací','＋ Añade aquí','＋ Add here'],addingHere:['✓ Afegint ací','✓ Añadiendo aquí','✓ Adding here'],emptyBranch:['Encara no hi ha blocs ací.','Aún no hay bloques aquí.','No blocks here yet.'],
 empty:['Toca un bloc per afegir-lo al programa.','Toca un bloque para añadirlo al programa.','Tap a block to add it to the program.'],
 emptyFn:['Escriu ací una seqüència reutilitzable. Després utilitza Crida funció al programa principal.','Escribe aquí una secuencia reutilizable. Después usa Llama función en el programa principal.','Build a reusable sequence here. Then use Call function in the main program.'],
 clear:['Esborra programa','Borra el programa','Clear program'],viewBoard:['↑ Tauler','↑ Tablero','↑ Board'],moveUp:['Puja el bloc','Sube el bloque','Move block up'],moveDown:['Baixa el bloc','Baja el bloque','Move block down'],remove:['Elimina el bloc','Elimina el bloque','Remove block'],
 how:['Com es juga?','¿Cómo se juega?','How to play'],
 rule1:['Mira la direcció del tren i planifica el recorregut fins a la bandera.','Mira la dirección del tren y planifica el recorrido hasta la bandera.','Look at the train’s direction and plan the route to the flag.'],
 rule2:['Toca els blocs per construir el programa. Els girs canvien la direcció, però no mouen el tren.','Toca los bloques para construir el programa. Los giros cambian la dirección, pero no mueven el tren.','Tap blocks to build your program. Turns change direction without moving the train.'],
 rule3:['Executa o avança pas a pas. Recull tots els paquets i evita els obstacles.','Ejecuta o avanza paso a paso. Recoge todos los paquetes y evita los obstáculos.','Run or step through the program. Collect every parcel and avoid obstacles.'],
 rule4:['Si afegeixes un bucle o condicional, selecciona Afig ací per programar-ne l’interior.','Si añades un bucle o condicional, selecciona Añade aquí para programar su interior.','When you add a loop or conditional, select Add here to build its body.'],
 ready:['Construeix un programa per arribar a la meta.','Construye un programa para llegar a la meta.','Build a program to reach the finish.'],
 added:['Bloc afegit. Pots continuar o executar el programa.','Bloque añadido. Puedes continuar o ejecutar el programa.','Block added. Keep building or run the program.'],
 edited:['Programa actualitzat.','Programa actualizado.','Program updated.'],
 codeClear:['Programa net. Torna a començar quan vulgues.','Programa vacío. Vuelve a empezar cuando quieras.','Program cleared. Start again whenever you want.'],
 resetMsg:['Tren en la posició inicial. El teu programa es conserva.','Tren en la posición inicial. Tu programa se conserva.','Train reset to the start. Your program is kept.'],
 paused:['Execució en pausa. Continua o fes un pas.','Ejecución en pausa. Continúa o da un paso.','Execution paused. Resume or take one step.'],
 max:['El programa ja té molts blocs. Prova a simplificar-lo.','El programa ya tiene muchos bloques. Intenta simplificarlo.','The program has many blocks. Try simplifying it.'],
 noProgram:['Afig almenys un bloc al programa principal.','Añade al menos un bloque al programa principal.','Add at least one block to the main program.'],
 noFunction:['La funció està buida. Afig-hi una seqüència.','La función está vacía. Añade una secuencia.','The function is empty. Add a sequence.'],
 emptyBlock:['Aquest bloc està buit. Programa’n l’interior.','Este bloque está vacío. Programa su interior.','This block is empty. Build its body.'],
 hit:['El tren ha trobat un obstacle o el límit del tauler. Revisa el programa.','El tren ha encontrado un obstáculo o el límite del tablero. Revisa el programa.','The train hit an obstacle or the board edge. Review your program.'],
 notGoal:['El programa ha acabat, però el tren no ha arribat a la meta.','El programa ha terminado, pero el tren no ha llegado a la meta.','The program ended, but the train did not reach the finish.'],
 missed:['Has arribat a la meta! Encara falta algun paquet.','¡Has llegado a la meta! Todavía falta algún paquete.','You reached the finish! Some parcels are still missing.'],
 tooLong:['El programa fa massa passos. Prova a simplificar-lo.','El programa hace demasiados pasos. Intenta simplificarlo.','The program takes too many steps. Try simplifying it.'],
 recursion:['La funció no pot cridar-se a si mateixa.','La función no puede llamarse a sí misma.','A function cannot call itself.'],
 moved:['Avança una casella.','Avanza una casilla.','Move forward one square.'],
 turnedLeft:['Gira a l’esquerra.','Gira a la izquierda.','Turn left.'],
 turnedRight:['Gira a la dreta.','Gira a la derecha.','Turn right.'],
 gotParcel:['📦 Paquet recollit!','📦 ¡Paquete recogido!','📦 Parcel collected!'],
 repeating:['Bucle: repetició {0} de {1}.','Bucle: repetición {0} de {1}.','Loop: repeat {0} of {1}.'],
 blocked:['Hi ha un obstacle davant: executa la branca SI.','Hay un obstáculo delante: ejecuta la rama SI.','Blocked ahead: execute the IF branch.'],
 unblocked:['El pas està lliure: executa la branca SI NO.','El paso está libre: ejecuta la rama SI NO.','The way is clear: execute the ELSE branch.'],
 calling:['Crida la funció.','Llama a la función.','Call the function.'],
 casePassed:['Tauler {0} superat! Comprovem l’altre.','¡Tablero {0} superado! Comprobamos el otro.','Board {0} passed! Testing the other board.'],
 caseStart:['Provem el mateix programa al tauler {0}.','Probamos el mismo programa en el tablero {0}.','Testing the same program on board {0}.'],
 reqRepeat:['Ruta correcta! Ara practica amb un bucle que s’execute.','¡Ruta correcta! Ahora practica con un bucle que se ejecute.','Correct route! Now use a loop that actually runs.'],
 reqIf:['La ruta és correcta, però cal que el condicional execute les dues opcions en les proves.','La ruta es correcta, pero el condicional debe ejecutar ambas opciones en las pruebas.','Correct route, but the conditional must run both branches across the tests.'],
 reqCall:['Ruta correcta! Cal reutilitzar la funció almenys dues vegades.','¡Ruta correcta! Debes reutilizar la función al menos dos veces.','Correct route! Reuse the function at least twice.'],
 success:['🎉 Repte resolt! Molt bona feina.','🎉 ¡Reto resuelto! Muy buen trabajo.','🎉 Challenge solved! Great work.'],
 allDone:['🏆 Enhorabona! Has completat els 20 reptes de Panderobot.','🏆 ¡Enhorabuena! Has completado los 20 retos de Panderobot.','🏆 Congratulations! You completed all 20 Panderobot challenges.']
};
const posKey=(r,c)=>r+','+c;
function initialState(v){return {r:v.start[0],c:v.start[1],d:v.dir,visited:[posKey(...v.start)],collected:[]};}
function simulate(level,v,main,fn){
 let state=initialState(v), walls=new Set(v.walls.map(x=>posKey(...x))), stations=new Set(v.stations.map(x=>posKey(...x)));
 const events=[], stats={repeat:0,ifTrue:0,ifFalse:0,call:0}; let steps=0;
 function snapshot(){return {r:state.r,c:state.c,d:state.d,visited:[...state.visited],collected:[...state.collected]};}
 function record(b,key,args=[],root='main',kind='info'){events.push({state:snapshot(),id:b?.id??null,key,args,root,kind});}
 function blocked(r,c){return r<0||c<0||r>=level.n||c>=level.n||walls.has(posKey(r,c));}
 function validateTick(){if(++steps>240)throw {key:'tooLong'};}
 function exec(nodes,root='main',depth=0){
  if(depth>10)throw {key:'tooLong'};
  for(const b of nodes){
   validateTick();
   if(b.type==='forward'){
    const [dr,dc]=DIRS[state.d],r=state.r+dr,c=state.c+dc;
    if(blocked(r,c)){record(b,'hit',[],root,'error');throw {key:'hit',recorded:true};}
    state.r=r;state.c=c;const key=posKey(r,c);
    if(!state.visited.includes(key))state.visited.push(key);
    const got=stations.has(key)&&!state.collected.includes(key);
    if(got)state.collected.push(key);
    record(b,got?'gotParcel':'moved',[],root);
   }else if(b.type==='left'||b.type==='right'){
    state.d=(state.d+(b.type==='left'?3:1))%4;record(b,b.type==='left'?'turnedLeft':'turnedRight',[],root);
   }else if(b.type==='repeat'){
    if(!b.body.length)throw {key:'emptyBlock'};
    stats.repeat++;
    for(let i=0;i<b.times;i++){validateTick();record(b,'repeating',[i+1,b.times],root);exec(b.body,root,depth+1);}
   }else if(b.type==='if'){
    const [dr,dc]=DIRS[state.d],hit=blocked(state.r+dr,state.c+dc);
    stats[hit?'ifTrue':'ifFalse']++;
    record(b,hit?'blocked':'unblocked',[],root);
    exec(hit?b.then:b.else,root,depth+1);
   }else if(b.type==='call'){
    if(root==='fn')throw {key:'recursion'};
    if(!fn.length)throw {key:'noFunction'};
    stats.call++;record(b,'calling',[],root);exec(fn,'fn',depth+1);
   }
  }
 }
 try {
  if(!main.length)throw {key:'noProgram'};
  exec(main);
  if(state.r!==v.goal[0]||state.c!==v.goal[1])throw {key:'notGoal'};
  if(state.collected.length!==stations.size)throw {key:'missed'};
  return {ok:true,events,state:snapshot(),stats};
 }catch(e){if(!e.recorded)record(null,e.key||'tooLong',[],'main','error');return {ok:false,events,state:snapshot(),stats,error:e.key||'tooLong'};}
}
function makeTrace(l,main,fn){
 const events=[],results=[];
 for(let i=0;i<l.variants.length;i++){
  const v=l.variants[i];
  if(i)events.push({caseIndex:i,state:initialState(v),id:null,key:'caseStart',args:[i+1],root:'main',kind:'info'});
  const result=simulate(l,v,main,fn);
  results.push(result);
  events.push(...result.events.map(e=>({...e,caseIndex:i})));
  if(!result.ok){events[events.length-1].final=true;return {events,ok:false};}
  if(i<l.variants.length-1)events.push({caseIndex:i,state:result.state,id:null,key:'casePassed',args:[i+1],root:'main',kind:'success'});
 }
 let error=null;
 if(l.required.includes('repeat')&&results.some(x=>x.stats.repeat===0))error='reqRepeat';
 if(l.required.includes('if')&&(!results.some(x=>x.stats.ifTrue>0)||!results.some(x=>x.stats.ifFalse>0)))error='reqIf';
 if(l.required.includes('call')&&results.some(x=>x.stats.call<2))error='reqCall';
 events.push({caseIndex:l.variants.length-1,state:results[results.length-1].state,id:null,key:error||'success',args:[],root:'main',kind:error?'error':'success',final:true,solved:!error});
 return {events,ok:!error};
}
if(typeof module!=='undefined'&&module.exports)module.exports={LEVELS,simulate,makeTrace,initialState};
if(typeof document!=='undefined')init();
function init(){
 const $=id=>document.getElementById(id);
 const saved=(()=>{try{const v=JSON.parse(localStorage.getItem('edulab-panderobot-v1')||'{}');return v&&typeof v==='object'?v:{}}catch(e){return {}}})();
 let lang=Number.isInteger(saved.lang)&&saved.lang>=0&&saved.lang<=2?saved.lang:0;
 const completed=new Set(Array.isArray(saved.completed)?saved.completed.filter(x=>Number.isInteger(x)&&x>=0&&x<20):[]);
 const programs=LEVELS.map(()=>({main:[],fn:[]}));
 let current=0,caseIndex=0,editorRoot='main',target={root:'main',owner:null,branch:null},nextId=1,trace=null,cursor=0,timer=null,auto=false,finished=false,lastMessage={key:'ready',args:[],kind:'info'},hintVisible=false,activeId=null,activeRoot='main',currentState=initialState(LEVELS[0].variants[0]);
 const t=(key,...args)=>(I18N[key]?.[lang]??key).replace(/\{(\d+)\}/g,(_,n)=>String(args[Number(n)]??''));
 const level=()=>LEVELS[current],code=()=>programs[current],variant=()=>level().variants[caseIndex];
 const stage=()=>current<5?'sequence':current<10?'route':current<14?'loops':current<17?'conditions':'functions';
 const direction=d=>t(['north','east','south','west'][d]);
 const persist=()=>{try{localStorage.setItem('edulab-panderobot-v1',JSON.stringify({lang,completed:[...completed]}));}catch(e){}};
 function el(tag,cls='',text=''){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
 function button(cls,text,label,action){const b=el('button',cls,text);b.type='button';b.setAttribute('aria-label',label||text);b.onclick=action;return b;}
 function feedback(key,args=[],kind='info'){lastMessage={key,args,kind};$('feedback').className='feedback '+(kind==='info'?'':kind);$('feedback').textContent=t(key,...args);}
 function renderProgress(){
  $('progress-text').textContent=t('progress',completed.size);
  $('progress-bar').style.width=completed.size/20*100+'%';$('progress').setAttribute('aria-valuenow',String(completed.size));
  $('stage').textContent=t(stage());$('level-buttons').replaceChildren();
  LEVELS.forEach((v,i)=>{const label=t('level',i+1,v.name[lang]);const b=button('level-button'+(completed.has(i)?' done':''),String(i+1)+(completed.has(i)?' ✓':''),label,()=>loadLevel(i));b.setAttribute('aria-pressed',String(i===current));$('level-buttons').append(b);});
 }
 function renderObjective(){
  const l=level();let txt=t(l.variants.some(v=>v.stations.length)?'collect':'objective');
  if(l.variants.length>1)txt+=' '+t('both');
  for(const req of l.required)txt+=' '+t({repeat:'needRepeat',if:'needIf',call:'needCall'}[req]);
  $('level-title').textContent=l.name[lang];$('objective').textContent=txt;
  $('case-count').hidden=l.variants.length===1;
  $('case-count').textContent=t('caseCount',caseIndex+1,l.variants.length);
  $('case-buttons').hidden=l.variants.length===1;$('case-buttons').replaceChildren();
  l.variants.forEach((_,i)=>{if(l.variants.length<2)return;const b=button('case-btn',t('case',String.fromCharCode(65+i)),t('case',String.fromCharCode(65+i)),()=>{resetExecution(i);feedback('ready');});b.setAttribute('aria-pressed',String(caseIndex===i));$('case-buttons').append(b);});
 }
 function renderBoard(){
  const l=level(),v=variant(),s=currentState,board=$('board'),walls=new Set(v.walls.map(x=>posKey(...x))),stops=new Set(v.stations.map(x=>posKey(...x)));
  board.setAttribute('aria-label',t('board'));board.style.gridTemplateColumns='repeat('+l.n+',minmax(0,1fr))';board.replaceChildren();
  for(let r=0;r<l.n;r++)for(let c=0;c<l.n;c++){
   const k=posKey(r,c),isTrain=r===s.r&&c===s.c,goal=r===v.goal[0]&&c===v.goal[1],wall=walls.has(k),parcel=stops.has(k),collected=s.collected.includes(k),visited=s.visited.includes(k);
   let klass='tile',symbol='',label=t('clearTile');
   if(wall){klass+=' wall';symbol='🧱';label=t('wall');}
   else if(goal){klass+=' goal';symbol='🏁';label=t('goal');}
   else if(parcel){klass+=' parcel';symbol=collected?'✓':'📦';label=t(collected?'collected':'parcel');}
   else if(visited){klass+=' visited';label=t('visited');}
   if(isTrain){klass+=' train';label+=', '+t('train',direction(s.d));}
   const cell=el('div',klass);cell.setAttribute('role','img');cell.setAttribute('aria-label',t('tile',r+1,c+1,label));
   if(symbol){const icon=el('span','tile-symbol',symbol);icon.setAttribute('aria-hidden','true');cell.append(icon);}
   if(isTrain){const img=el('img','train-logo');img.src='../panderodoku/logo.png';img.alt='';img.setAttribute('aria-hidden','true');const arrow=el('span','direction',ARROWS[s.d]);arrow.setAttribute('aria-hidden','true');cell.append(img,arrow);}
   board.append(cell);
  }
  $('position').textContent=t('location',s.r+1,s.c+1,direction(s.d),s.collected.length,v.stations.length);
  $('case-count').textContent=t('caseCount',caseIndex+1,l.variants.length);
  Array.from($('case-buttons').children).forEach((b,i)=>b.setAttribute('aria-pressed',String(caseIndex===i)));
 }
 function walk(nodes,fn,depth=0){for(const node of nodes){fn(node,depth);if(node.type==='repeat')walk(node.body,fn,depth+1);if(node.type==='if'){walk(node.then,fn,depth+1);walk(node.else,fn,depth+1);}}}
 function findNode(id,root){let result=null;walk(code()[root],(b,depth)=>{if(b.id===id)result={b,depth};});return result;}
 function countBlocks(){let n=0;walk(code().main,()=>n++);walk(code().fn,()=>n++);return n;}
 function rootTarget(root=editorRoot){target={root,owner:null,branch:null};}
 function targetList(){if(!target.owner)return code()[target.root];const found=findNode(target.owner,target.root);if(!found){rootTarget();return code()[editorRoot];}return found.b[target.branch];}
 function targetName(){if(!target.owner)return t(target.root==='main'?'main':'fn');return t(target.branch==='body'?'repeatBody':target.branch==='then'?'ifTrue':'ifFalse');}
 function selectTarget(owner,branch){target={root:editorRoot,owner,branch};renderEditor();}
 function addBlock(type){
  if(countBlocks()>=50){feedback('max',[],'error');return;}
  const b={id:nextId++,type};
  if(type==='repeat'){b.times=2;b.body=[];}
  if(type==='if'){b.then=[];b.else=[];}
  targetList().push(b);
  if(type==='repeat')target={root:editorRoot,owner:b.id,branch:'body'};
  if(type==='if')target={root:editorRoot,owner:b.id,branch:'then'};
  resetAfterEdit('added');
 }
 function makeBranch(b,branch,key){
  const area=el('div','branch'),head=el('div','branch-head');head.append(el('span','',t(key)));
  const selected=target.owner===b.id&&target.branch===branch&&target.root===editorRoot;
  const btn=button('branch-add',t(selected?'addingHere':'addHere'),t(key)+' · '+t('addHere'),()=>selectTarget(b.id,branch));btn.setAttribute('aria-pressed',String(selected));head.append(btn);area.append(head);
  if(!b[branch].length)area.append(el('div','branch-empty',t('emptyBranch')));
  else renderNodes(b[branch],area);
  return area;
 }
 function renderNodes(nodes,container){
  nodes.forEach((b,i)=>{
   const node=el('div','node '+b.type);node.dataset.id=String(b.id);
   if(activeId===b.id&&activeRoot===editorRoot)node.classList.add('active');
   const row=el('div','node-row');row.append(el('span','node-label',SYMBOLS[b.type]+' '+t(b.type)));
   if(b.type==='repeat'){
    const select=el('select');select.setAttribute('aria-label',t('times'));
    for(let n=2;n<=5;n++){const opt=el('option','',String(n));opt.value=String(n);select.append(opt);}
    select.value=String(b.times);select.onchange=()=>{b.times=Number(select.value);resetAfterEdit('edited');};row.append(select);
   }
   const actions=el('div','node-actions');
   const up=button('mini','↑',t('moveUp'),()=>{[nodes[i-1],nodes[i]]=[nodes[i],nodes[i-1]];resetAfterEdit('edited');});up.disabled=i===0;
   const down=button('mini','↓',t('moveDown'),()=>{[nodes[i+1],nodes[i]]=[nodes[i],nodes[i+1]];resetAfterEdit('edited');});down.disabled=i===nodes.length-1;
   const remove=button('mini','×',t('remove'),()=>{nodes.splice(i,1);if(target.owner&&!findNode(target.owner,editorRoot))rootTarget();resetAfterEdit('edited');});
   actions.append(up,down,remove);row.append(actions);node.append(row);
   if(b.type==='repeat')node.append(makeBranch(b,'body','repeatBody'));
   else if(b.type==='if')node.append(makeBranch(b,'then','ifTrue'),makeBranch(b,'else','ifFalse'));
   container.append(node);
  });
 }
 function renderEditor(){
  const l=level(),hasFunction=l.commands.includes('call');$('fn-tab').hidden=!hasFunction;
  if(!hasFunction&&editorRoot==='fn'){editorRoot='main';rootTarget();}
  $('main-tab').setAttribute('aria-pressed',String(editorRoot==='main'));$('fn-tab').setAttribute('aria-pressed',String(editorRoot==='fn'));
  $('clear').textContent='× '+t(editorRoot==='fn'?'clearFn':'clear');$('block-count').textContent=t('blocks',countBlocks());$('target-caption').textContent=t('addTo',targetName());$('parent-target').hidden=!target.owner;
  $('palette').replaceChildren();
  const depth=target.owner?(findNode(target.owner,target.root)?.depth??0)+1:0;
  l.commands.filter(x=>editorRoot!=='fn'||x!=='call').forEach(type=>{
   const b=button('palette-button '+type,'',t(type),()=>addBlock(type));b.append(el('span','symbol',SYMBOLS[type]),el('span','',t(type)));if(depth>=3&&(type==='repeat'||type==='if'))b.disabled=true;$('palette').append(b);
  });
  const list=$('program');list.replaceChildren();if(!code()[editorRoot].length)list.append(el('div','program-empty',t(editorRoot==='fn'?'emptyFn':'empty')));else renderNodes(code()[editorRoot],list);
 }
 function synchronizeRun(){ $('pause').disabled=!auto;$('step').disabled=auto;$('run').disabled=auto;}
 function stopTimer(){if(timer!==null){clearTimeout(timer);timer=null;}auto=false;synchronizeRun();}
 function resetExecution(which=caseIndex){stopTimer();trace=null;cursor=0;finished=false;activeId=null;activeRoot='main';caseIndex=which;currentState=initialState(variant());$('next').hidden=true;renderBoard();renderEditor();}
 function resetAfterEdit(message){resetExecution(caseIndex);feedback(message);}
 function loadLevel(i){
  if(i<0||i>=LEVELS.length)return;
  stopTimer();current=i;caseIndex=0;editorRoot='main';rootTarget();hintVisible=false;$('hint-text').hidden=true;
  renderProgress();renderObjective();resetExecution(0);feedback('ready');
 }
 function prepare(){
  if(!code().main.length){feedback('noProgram',[],'error');return false;}
  resetExecution(0);trace=makeTrace(level(),code().main,code().fn);cursor=0;finished=false;return true;
 }
 function paintActive(){
  for(const node of $('program').querySelectorAll('.node'))node.classList.toggle('active',Number(node.dataset.id)===activeId&&activeRoot===editorRoot);
 }
 function advance(){
  if(!trace||finished||cursor>=trace.events.length)return false;
  const event=trace.events[cursor++];caseIndex=event.caseIndex;currentState=event.state;activeId=event.id;activeRoot=event.root;renderBoard();paintActive();
  if(event.final){
   finished=true;stopTimer();if(event.solved){completed.add(current);persist();renderProgress();$('next').hidden=current===LEVELS.length-1;feedback(completed.size===20?'allDone':'success',[],'success');}else feedback(event.key,event.args,'error');return false;
  }
  feedback(event.key,event.args,event.kind);return true;
 }
 function autoplay(){
  if(auto)return;
  if(!trace||finished){if(!prepare())return;}
  auto=true;synchronizeRun();
  const tick=()=>{if(!auto)return;const more=advance();if(more&&auto)timer=setTimeout(tick,330);else stopTimer();};
  tick();
 }
 function stepOnce(){if(auto)return;if(!trace||finished){if(!prepare())return;}advance();}
 function setLanguage(){
  document.documentElement.lang=['ca','es','en'][lang];
  $('lang').value=String(lang);$('lang-label').textContent=t('language');$('lang').setAttribute('aria-label',t('language'));
  const keys={'subtitle':'subtitle','goal-label':'goal','wall-label':'wall','parcel-label':'parcel','run':'run','step':'step','pause':'pause','reset':'reset','hint':'hint','next':'next','editor-title':'editor','main-tab':'main','fn-tab':'fn','parent-target':'root','view-board':'viewBoard','rules-title':'how'};
  for(const [id,key] of Object.entries(keys))$(id).textContent=t(key);
  $('navigation').setAttribute('aria-label',t('navigation'));$('levels-section').setAttribute('aria-label',t('levelsLabel'));$('editor-tabs').setAttribute('aria-label',t('programGroup'));$('palette').setAttribute('aria-label',t('paletteLabel'));
  $('rules-list').replaceChildren(...['rule1','rule2','rule3','rule4'].map(k=>el('li','',t(k))));
  $('hint-text').textContent=level().hint[lang];$('hint-text').hidden=!hintVisible;
  renderProgress();renderObjective();renderBoard();renderEditor();feedback(lastMessage.key,lastMessage.args,lastMessage.kind);
  persist();
 }
 $('lang').onchange=()=>{lang=Number($('lang').value);setLanguage();};
 $('run').onclick=autoplay;$('step').onclick=stepOnce;$('pause').onclick=()=>{stopTimer();feedback('paused');};$('reset').onclick=()=>{resetExecution(caseIndex);feedback('resetMsg');};$('next').onclick=()=>loadLevel(current+1);
 $('hint').onclick=()=>{hintVisible=!hintVisible;$('hint-text').hidden=!hintVisible;$('hint-text').textContent=level().hint[lang];};
 $('main-tab').onclick=()=>{editorRoot='main';rootTarget();renderEditor();};$('fn-tab').onclick=()=>{editorRoot='fn';rootTarget();renderEditor();};$('parent-target').onclick=()=>{rootTarget();renderEditor();};
 $('clear').onclick=()=>{code()[editorRoot]=[];rootTarget();resetAfterEdit('codeClear');};
 $('view-board').onclick=()=>{$('level-title').scrollIntoView({block:'start',behavior:'auto'});};
 loadLevel(0);setLanguage();
}
