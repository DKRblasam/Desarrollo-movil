  Grp(v0.2026.11.18.08.17.stable_05)enera una nota de obsidian de los siguientes temas: Investigar, documenta y entiende los siguientes conceptos: 1. ¿Qué es LocalStorage? 2. ¿Cómo funciona el almacenamiento clave-valor? 3. ¿Cuál es la diferencia entre LocalStorage y las variables de estado de React (useState)? 4. ¿Para qué sirven los métodos setItem(), getItem() y removeItem()? 5. ¿Por qué es necesario utilizar JSON.stringify() y JSON.parse()? 6. ¿Qué limitaciones tiene LocalStorage? 7. ¿Qué sucede con los datos almacenados cuando se limpia el almacenamiento del navegador? 8. ¿Cuál es la diferencia entre almacenamiento local y una base de datos tradicional?import { registerRootComponent } from 'expo';

import App from './App';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
