# README

Hola equipo de desarrollo 
Aquí les dejo una breve explicación del proyecto y algunos puntos importantes sobre la implementación.

Este módulo fue construido siguiendo el diseño del PDF lo más fiel posible, procurando mantener una estructura clara y un flujo fácil de entender. El código está completamente optimizado y preparado para funcionar de forma responsiva, así que pueden revisarlo sin problema tanto en escritorio como en dispositivos móviles. Todo debería adaptarse sin romper el layout.

Se agregaron validaciones básicas para evitar que el formulario pueda enviarse vacío; solo cuando los campos requeridos están completos se habilita el envío. Al finalizar, la aplicación muestra un JSON con la data que recibiría el backend, lo que ayuda bastante para pruebas y depuración. Además, la barra de progreso se va actualizando conforme el usuario avanza en cada sección del formulario, dando una mejor experiencia visual.

En general, el objetivo fue mantener el código ordenado, modular y fácil de mantener.

🚀 Cómo correr el proyecto

Asegúrense de tener instalados:

Node.js (versión recomendada: LTS)

Angular CLI

Si no tienen Angular CLI instalado:

npm install -g @angular/cli

1. Instalar dependencias
npm install

2. Levantar el servidor de desarrollo
ng serve --open


O si necesitan especificar un puerto:

ng serve --port=4200


El proyecto estará disponible aquí:
http://localhost:4200


