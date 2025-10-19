# ⚙️ API de Usuarios – Backend (Node.js + Express)

API REST sencilla para gestionar usuarios 👥  
Implementada con **Express** en [index.js](index.js) y datos iniciales en [data/users.js](data/users.js).

---

## 🗂️ Estructura del proyecto
- 🧠 [index.js](index.js) — punto de entrada; define los endpoints [`app.get`](index.js) y [`app.post`](index.js).  
- 📦 [data/users.js](data/users.js) — arreglo inicial exportado como [`users`](data/users.js).  
- ⚙️ [package.json](package.json) — scripts y dependencias.  
- 📘 [README.md](README.md) — documentación (este archivo).  

**Estructura en disco:**
```
users-api-backend/
 ├── index.js
 ├── package.json
 ├── README.md
 └── data/
     └── users.js
```

---

## 🧰 Requisitos
- 🟢 **Node.js** (versión compatible)
- 📦 **npm**

---

## ⚙️ Instalación
```bash
npm install
```

---

## 🚀 Ejecución
Modo desarrollo (usa el script `dev` en [package.json](package.json)):

```bash
npm run dev
```

Por defecto el servidor escucha en el **puerto 3000** 🔌  
Puedes cambiarlo editando la llamada `app.listen` en [index.js](index.js).

> 💡 **Nota:** `nodemon` está listado en `dependencies`. Para producción, es recomendable moverlo a `devDependencies`.

---

## 🌐 Endpoints disponibles

### 🟩 GET /users  
📄 **Descripción:** devuelve la lista completa de usuarios (JSON) tomada de [data/users.js](data/users.js).  
📦 **Ejemplo:**
```bash
curl http://localhost:3000/users
```

---

### 🟨 POST /users  
✏️ **Descripción:** recibe un objeto JSON y lo inserta al inicio del arreglo en memoria (`users.unshift(...)`).  
Devuelve el objeto creado.  
📦 **Ejemplo:**
```bash
curl -X POST http://localhost:3000/users   -H "Content-Type: application/json"   -d '{
    "name": "Nuevo Usuario",
    "phone": "3000000000",
    "email": "nuevo@example.com",
    "address": "Calle Ejemplo 1",
    "age": 30,
    "photoUrl": "https://example.com/photo.jpg"
  }'
```

---

## 👤 Estructura de un usuario (ejemplo)
```json
{
  "name": "Juan Pérez",
  "phone": "3216549870",
  "email": "juanperez@example.com",
  "address": "Calle 123 #45-67",
  "age": 28,
  "photoUrl": "https://randomuser.me/api/portraits/men/12.jpg"
}
```
🧩 Los usuarios iniciales reales están en [data/users.js](data/users.js).

---

## ⚠️ Notas importantes
- 💾 **Persistencia:** los datos se almacenan en memoria (variable exportada en [data/users.js](data/users.js)).  
  Los cambios se pierden al reiniciar el servidor.  
  Para persistencia real, conecta una base de datos o guarda en archivo.  
- 🌐 **CORS** está habilitado en [index.js](index.js) para permitir peticiones desde un frontend.  
- 🚫 **Validación:** no hay validación de entrada; ten cuidado al enviar datos por POST.  
- 🎓 **Uso académico:** proyecto de práctica / ejemplo del **Corte 2**.

---

## 🤝 Cómo contribuir
1. 🍴 Realiza un **fork**, crea una **branch**, y abre un **pull request**.  
2. 💬 Añade validaciones y persistencia (archivo o base de datos).  
3. 🧹 Mueve `nodemon` a `devDependencies` si corresponde.

---

## 👨‍💻 Autor
**Haminton Joven Cano**  
🎓 Proyecto académico – *Corporación Instituto de Administración y Finanzas (CIAF)*  
📘 Asignatura: **Programación IV**  
🧩 Corte 2 – Desarrollo Backend con Node.js y Express
