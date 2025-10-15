# 🍽️ Contador de Calorías con IA

Una aplicación web moderna que utiliza Inteligencia Artificial para analizar imágenes de comida y proporcionar información nutricional detallada, incluyendo calorías y macronutrientes.

## ✨ Características

- 📸 **Análisis de imágenes con IA**: Sube una foto de tu comida y obtén un análisis nutricional completo
- 🎯 **Detección automática**: Identifica automáticamente los alimentos en la imagen
- 📊 **Información detallada**: Calorías, proteínas, carbohidratos y grasas
- 🎨 **Interfaz moderna**: Diseño responsive y atractivo con Tailwind CSS
- 🖱️ **Drag & Drop**: Arrastra y suelta imágenes fácilmente
- 🚀 **Modo demo**: Funciona sin API key para pruebas con datos de ejemplo

## 🛠️ Tecnologías Utilizadas

- **Backend**: Flask (Python)
- **IA**: OpenAI GPT-4 Vision API
- **Frontend**: HTML5, CSS3 (Tailwind CSS), JavaScript
- **Procesamiento de imágenes**: Pillow (PIL)

## 📋 Requisitos Previos

- Python 3.7 o superior
- pip (gestor de paquetes de Python)
- Una API key de OpenAI (opcional para modo demo)

## 🚀 Instalación

1. **Clona o descarga el proyecto**

2. **Instala las dependencias**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Configura la API key de OpenAI** (opcional):
   - Copia el archivo `.env.example` a `.env`:
     ```bash
     copy .env.example .env
     ```
   - Edita el archivo `.env` y agrega tu API key de OpenAI:
     ```
     OPENAI_API_KEY=tu_api_key_aqui
     ```
   - Obtén tu API key en: https://platform.openai.com/api-keys

   **Nota**: Si no configuras una API key, la aplicación funcionará en modo demo con datos de ejemplo.

## 🎮 Uso

1. **Inicia la aplicación**:
   ```bash
   python app.py
   ```

2. **Abre tu navegador** y ve a:
   ```
   http://127.0.0.1:5000
   ```

3. **Sube una imagen**:
   - Arrastra y suelta una imagen de comida
   - O haz clic en "Seleccionar archivo"

4. **Analiza**:
   - Haz clic en "Analizar con IA"
   - Espera unos segundos mientras la IA procesa la imagen

5. **Obtén resultados**:
   - Visualiza las calorías totales
   - Revisa el desglose de cada alimento
   - Consulta los macronutrientes (proteínas, carbohidratos, grasas)

## 📁 Estructura del Proyecto

```
calorie-counter-ai/
├── app.py                  # Aplicación Flask principal
├── requirements.txt        # Dependencias de Python
├── .env.example           # Ejemplo de configuración
├── README.md              # Este archivo
├── templates/
│   └── index.html         # Interfaz de usuario
├── static/
│   ├── css/
│   │   └── style.css      # Estilos personalizados
│   └── js/
│       └── main.js        # Lógica del cliente
└── uploads/               # Carpeta para imágenes subidas (se crea automáticamente)
```

## 🔧 Configuración Avanzada

### Cambiar el modelo de IA

En `app.py`, puedes cambiar el modelo de OpenAI en la línea:
```python
model="gpt-4o-mini"  # Cambia a "gpt-4-vision-preview" para mejor precisión
```

### Ajustar el tamaño máximo de archivo

En `app.py`, modifica:
```python
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB por defecto
```

### Formatos de imagen soportados

Por defecto, se aceptan: PNG, JPG, JPEG, GIF, WEBP

Para agregar más formatos, edita en `app.py`:
```python
ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'webp'}
```

## ⚠️ Notas Importantes

- **Precisión**: Los resultados son estimaciones basadas en IA y pueden variar. No deben usarse como única fuente para decisiones médicas o dietéticas.
- **Costos**: El uso de la API de OpenAI tiene costos asociados. Revisa los precios en https://openai.com/pricing
- **Privacidad**: Las imágenes se procesan localmente y se envían a OpenAI para análisis. Lee la política de privacidad de OpenAI.
- **Modo Demo**: Sin API key, la aplicación muestra datos de ejemplo para demostración.

## 🐛 Solución de Problemas

### Error: "No module named 'flask'"
```bash
pip install -r requirements.txt
```

### Error: "OPENAI_API_KEY not found"
- Asegúrate de haber creado el archivo `.env` con tu API key
- O simplemente usa la aplicación en modo demo

### La imagen no se analiza
- Verifica que el formato sea compatible (JPG, PNG, etc.)
- Asegúrate de que la imagen no supere 16MB
- Revisa que la imagen contenga comida visible

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Si encuentras un bug o tienes una sugerencia:
1. Reporta el issue
2. Propón mejoras
3. Envía un pull request

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la licencia MIT.

## 🙏 Agradecimientos

- OpenAI por su increíble API de Vision
- Flask por el framework web
- Tailwind CSS por los estilos
- Font Awesome por los iconos

## 📞 Soporte

Si tienes preguntas o necesitas ayuda, no dudes en contactar o abrir un issue en el repositorio.

---

**¡Disfruta analizando tus comidas con IA! 🍕🥗🍔**
