document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const dropZone = document.getElementById('dropZone');
    const imageUpload = document.getElementById('imageUpload');
    const imagePreview = document.getElementById('imagePreview');
    const previewImg = document.getElementById('previewImg');
    const removeImage = document.getElementById('removeImage');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const loading = document.getElementById('loading');
    const results = document.getElementById('results');
    const errorMessage = document.getElementById('errorMessage');
    const errorText = document.getElementById('errorText');
    const newAnalysisBtn = document.getElementById('newAnalysisBtn');

    let selectedFile = null;

    // Prevenir comportamiento por defecto del drag and drop
    ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, preventDefaults, false);
        document.body.addEventListener(eventName, preventDefaults, false);
    });

    function preventDefaults(e) {
        e.preventDefault();
        e.stopPropagation();
    }

    // Highlight drop zone cuando se arrastra un archivo
    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, highlight, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, unhighlight, false);
    });

    function highlight(e) {
        dropZone.classList.add('border-green-500', 'bg-green-50');
    }

    function unhighlight(e) {
        dropZone.classList.remove('border-green-500', 'bg-green-50');
    }

    // Manejar drop
    dropZone.addEventListener('drop', handleDrop, false);

    function handleDrop(e) {
        const dt = e.dataTransfer;
        const files = dt.files;
        handleFiles(files);
    }

    // Manejar selección de archivo
    imageUpload.addEventListener('change', function(e) {
        handleFiles(e.target.files);
    });

    function handleFiles(files) {
        if (files.length > 0) {
            const file = files[0];
            
            // Validar que sea una imagen
            if (!file.type.startsWith('image/')) {
                showError('Por favor selecciona un archivo de imagen válido');
                return;
            }

            // Validar tamaño (máximo 16MB)
            if (file.size > 16 * 1024 * 1024) {
                showError('La imagen es demasiado grande. Máximo 16MB');
                return;
            }

            selectedFile = file;
            displayImage(file);
            hideError();
        }
    }

    function displayImage(file) {
        const reader = new FileReader();
        reader.onload = function(e) {
            previewImg.src = e.target.result;
            imagePreview.classList.remove('hidden');
            analyzeBtn.classList.remove('hidden');
            dropZone.classList.add('hidden');
        };
        reader.readAsDataURL(file);
    }

    // Remover imagen
    removeImage.addEventListener('click', function() {
        resetUpload();
    });

    function resetUpload() {
        selectedFile = null;
        imageUpload.value = '';
        previewImg.src = '';
        imagePreview.classList.add('hidden');
        analyzeBtn.classList.add('hidden');
        dropZone.classList.remove('hidden');
        results.classList.add('hidden');
        hideError();
    }

    // Analizar imagen
    analyzeBtn.addEventListener('click', async function() {
        if (!selectedFile) {
            showError('Por favor selecciona una imagen primero');
            return;
        }

        // Mostrar loading
        loading.classList.remove('hidden');
        imagePreview.classList.add('hidden');
        analyzeBtn.classList.add('hidden');
        results.classList.add('hidden');
        hideError();

        try {
            // Crear FormData
            const formData = new FormData();
            formData.append('image', selectedFile);

            // Enviar al servidor
           // Archivo: script.js (en tu GitHub Pages)

// Define tu URL de Vercel como una constante al inicio de la función (o al inicio del script)
            const VERCEL_API_URL = 'https://calorias-ovekqyyxi-eversonalanyas-projects.vercel.app/api/analyze'; 

// ...
// Buscamos esta sección:
            // Enviar al servidor
            const response = await fetch(VERCEL_API_URL, { // <-- ¡CAMBIO REALIZADO!
                method: 'POST',
                body: formData
            });
// ...

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.error || 'Error al analizar la imagen');
            }

            // Mostrar resultados
            displayResults(data);

        } catch (error) {
            showError(error.message);
            imagePreview.classList.remove('hidden');
            analyzeBtn.classList.remove('hidden');
        } finally {
            loading.classList.add('hidden');
        }
    });

    function displayResults(data) {
        // Mostrar calorías totales
        document.getElementById('totalCalories').textContent = data.total_calories;

        // Mostrar advertencia de modo demo si aplica
        const demoWarning = document.getElementById('demoWarning');
        const demoText = document.getElementById('demoText');
        if (data.demo_mode) {
            demoText.textContent = data.notes || 'Funcionando en modo demo';
            demoWarning.classList.remove('hidden');
        } else {
            demoWarning.classList.add('hidden');
        }

        // Mostrar items de comida
        const foodItems = document.getElementById('foodItems');
        foodItems.innerHTML = '';

        data.items.forEach((item, index) => {
            const itemDiv = document.createElement('div');
            itemDiv.className = 'bg-gray-50 rounded-lg p-4 border border-gray-200';
            itemDiv.innerHTML = `
                <div class="flex justify-between items-start mb-2">
                    <h3 class="text-lg font-semibold text-gray-800">${item.name}</h3>
                    <span class="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">${item.calories} kcal</span>
                </div>
                <p class="text-sm text-gray-600 mb-3">${item.portion}</p>
                <div class="grid grid-cols-3 gap-2 text-center">
                    <div class="bg-white rounded p-2">
                        <p class="text-xs text-gray-500">Proteínas</p>
                        <p class="font-bold text-blue-600">${item.protein}g</p>
                    </div>
                    <div class="bg-white rounded p-2">
                        <p class="text-xs text-gray-500">Carbohidratos</p>
                        <p class="font-bold text-orange-600">${item.carbs}g</p>
                    </div>
                    <div class="bg-white rounded p-2">
                        <p class="text-xs text-gray-500">Grasas</p>
                        <p class="font-bold text-red-600">${item.fat}g</p>
                    </div>
                </div>
            `;
            foodItems.appendChild(itemDiv);
        });

        // Mostrar notas si existen y no es modo demo
        const notesSection = document.getElementById('notesSection');
        const notesText = document.getElementById('notesText');
        if (data.notes && !data.demo_mode) {
            notesText.textContent = data.notes;
            notesSection.classList.remove('hidden');
        } else {
            notesSection.classList.add('hidden');
        }

        // Mostrar sección de resultados
        results.classList.remove('hidden');
    }

    // Nuevo análisis
    newAnalysisBtn.addEventListener('click', function() {
        resetUpload();
    });

    // Funciones de utilidad
    function showError(message) {
        errorText.textContent = message;
        errorMessage.classList.remove('hidden');
    }

    function hideError() {
        errorMessage.classList.add('hidden');
        errorText.textContent = '';
    }
});
