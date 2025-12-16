
// const filters = {
//     brightness: {
//         value: 100,
//         min: 0,
//         max: 200,
//         unit: "%"
//     },
//     contrast: {
//         value: 100,
//         min: 0,
//         max: 200,
//         unit: "%"
//     },
//     saturate: {  // ✅ Changed from "saturation" to "saturate" (CSS property name)
//         value: 100,
//         min: 0,
//         max: 200,
//         unit: "%"
//     },
//     hueRotate: {  // ✅ Changed from "hueRotation" to "hueRotate" (CSS property name)
//         value: 0,
//         min: 0,
//         max: 360,
//         unit: "deg"
//     },
//     blur: {
//         value: 0,
//         min: 0,
//         max: 20,
//         unit: "px"
//     },
//     grayscale: {
//         value: 0,
//         min: 0,
//         max: 100,
//         unit: "%"
//     },
//     sepia: {
//         value: 0,
//         min: 0,
//         max: 100,
//         unit: "%"
//     },
//     opacity: {
//         value: 100,
//         min: 0,
//         max: 100,
//         unit: "%"
//     },
//     invert: {
//         value: 0,
//         min: 0,
//         max: 100,
//         unit: "%"
//     },
// };

// const imageCanvas = document.querySelector("#image-canvas");
// const imgInput = document.querySelector("#image-input");
// const canvasCtx = imageCanvas.getContext("2d");
// const resetButton = document.querySelector("#reset-btn");
// let file = null;
// let image = null;

// const filterContainer = document.querySelector(".filters");

// function createFilterElement(name, unit = "%", value, min, max) {
//     const div = document.createElement("div");
//     div.classList.add("filter");

//     const input = document.createElement("input");
//     input.type = "range";
//     input.min = min;
//     input.max = max;
//     input.value = value;
//     input.id = name;

//     const p = document.createElement("p");
//     p.innerText = name;

//     div.appendChild(p);
//     div.appendChild(input);

//     input.addEventListener("input", (event) => {
//         filters[name].value = input.value;  // ✅ Fixed: Using name parameter
//         applyFilter();
//     });

//     return div;
// }

// // Create filter controls
// Object.keys(filters).forEach(key => {
//     const filterElement = createFilterElement(
//         key,
//         filters[key].unit,
//         filters[key].value,
//         filters[key].min,
//         filters[key].max
//     );
//     filterContainer.appendChild(filterElement);
// });

// // Image upload handler
// imgInput.addEventListener("change", (event) => {
//     const file = event.target.files[0];
//     const imagePlaceholder = document.querySelector(".placeholder");
//     if (imagePlaceholder) {
//         imagePlaceholder.style.display = "none";
//     }

//     const img = new Image();
//     img.src = URL.createObjectURL(file);

//     img.onload = () => {
//         image = img;
//         imageCanvas.width = img.width;
//         imageCanvas.height = img.height;
//         canvasCtx.drawImage(img, 0, 0);
//         applyFilter();  // ✅ Apply filters immediately after loading
//     };
// });

// function applyFilter() {
//     if (!image) return;  // ✅ Don't apply if no image loaded
    
//     // ✅ Clear the canvas first
//     canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
    
//     // ✅ Fixed CSS filter string with correct property names
//     canvasCtx.filter = `
//         brightness(${filters.brightness.value}${filters.brightness.unit})
//         contrast(${filters.contrast.value}${filters.contrast.unit})
//         saturate(${filters.saturate.value}${filters.saturate.unit})
//         hue-rotate(${filters.hueRotate.value}${filters.hueRotate.unit})
//         blur(${filters.blur.value}${filters.blur.unit})
//         grayscale(${filters.grayscale.value}${filters.grayscale.unit})
//         sepia(${filters.sepia.value}${filters.sepia.unit})
//         opacity(${filters.opacity.value}${filters.opacity.unit})
//         invert(${filters.invert.value}${filters.invert.unit})
//     `;
    
//     canvasCtx.drawImage(image, 0, 0);
// }

// // ✅ Optional: Reset filters button
// function resetFilters() {
//     Object.keys(filters).forEach(key => {
//         filters[key].value = key === 'brightness' || key === 'contrast' || 
//                             key === 'saturate' || key === 'opacity' ? 100 : 
//                             key === 'hueRotate' ? 0 : 0;
        
//         // Update slider value
//         const input = document.getElementById(key);
//         if (input) {
//             input.value = filters[key].value;
//         }
//     });
//     applyFilter();
// }

// resetButton.addEventListener("click", () => {
//     Object.keys(filters).forEach(key => {
//     const filterElement = createFilterElement(
//         key,
//         filters[key].unit,
//         filters[key].value,
//         filters[key].min,
//         filters[key].max
//     );
//     filterContainer.appendChild(filterElement);
// });

// applyFilter();

// })














const filters = {
    brightness: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
        defaultValue: 100
    },
    contrast: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
        defaultValue: 100
    },
    saturate: {
        value: 100,
        min: 0,
        max: 200,
        unit: "%",
        defaultValue: 100
    },
    hueRotate: {
        value: 0,
        min: 0,
        max: 360,
        unit: "deg",
        defaultValue: 0
    },
    blur: {
        value: 0,
        min: 0,
        max: 20,
        unit: "px",
        defaultValue: 0
    },
    grayscale: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%",
        defaultValue: 0
    },
    sepia: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%",
        defaultValue: 0
    },
    opacity: {
        value: 100,
        min: 0,
        max: 100,
        unit: "%",
        defaultValue: 100
    },
    invert: {
        value: 0,
        min: 0,
        max: 100,
        unit: "%",
        defaultValue: 0
    },
};

const imageCanvas = document.querySelector("#image-canvas");
const imgInput = document.querySelector("#image-input");
const canvasCtx = imageCanvas.getContext("2d");
const resetButton = document.querySelector("#reset-btn");
const downloadButton = document.querySelector("#download-btn");
let file = null;
let image = null;

const filterContainer = document.querySelector(".filters");

function createFilterElement(name, unit = "%", value, min, max) {
    const div = document.createElement("div");
    div.classList.add("filter");

    const input = document.createElement("input");
    input.type = "range";
    input.min = min;
    input.max = max;
    input.value = value;
    input.id = name;

    const p = document.createElement("p");
    p.innerText = name;

    div.appendChild(p);
    div.appendChild(input);

    input.addEventListener("input", (event) => {
        filters[name].value = input.value;
        applyFilter();
    });

    return div;
}

// Create filter controls
Object.keys(filters).forEach(key => {
    const filterElement = createFilterElement(
        key,
        filters[key].unit,
        filters[key].value,
        filters[key].min,
        filters[key].max
    );
    filterContainer.appendChild(filterElement);
});

// Image upload handler
imgInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    const imagePlaceholder = document.querySelector(".placeholder");
    if (imagePlaceholder) {
        imagePlaceholder.style.display = "none";
    }

    const img = new Image();
    img.src = URL.createObjectURL(file);

    img.onload = () => {
        image = img;
        imageCanvas.width = img.width;
        imageCanvas.height = img.height;
        canvasCtx.drawImage(img, 0, 0);
        applyFilter();
    };
});

function applyFilter() {
    if (!image) return;
    
    canvasCtx.clearRect(0, 0, imageCanvas.width, imageCanvas.height);
    
    canvasCtx.filter = `
        brightness(${filters.brightness.value}${filters.brightness.unit})
        contrast(${filters.contrast.value}${filters.contrast.unit})
        saturate(${filters.saturate.value}${filters.saturate.unit})
        hue-rotate(${filters.hueRotate.value}${filters.hueRotate.unit})
        blur(${filters.blur.value}${filters.blur.unit})
        grayscale(${filters.grayscale.value}${filters.grayscale.unit})
        sepia(${filters.sepia.value}${filters.sepia.unit})
        opacity(${filters.opacity.value}${filters.opacity.unit})
        invert(${filters.invert.value}${filters.invert.unit})
    `;
    
    canvasCtx.drawImage(image, 0, 0);
}

// ✅ FIXED: Reset filters function
resetButton.addEventListener("click", () => {
    // Reset all filter values to their defaults
    Object.keys(filters).forEach(key => {
        // Reset the value in the filters object
        if (key === 'brightness' || key === 'contrast' || 
            key === 'saturate' || key === 'opacity') {
            filters[key].value = 100;
        } else if (key === 'hueRotate') {
            filters[key].value = 0;
        } else {
            filters[key].value = 0;
        }
        
        // ✅ Find the existing input element and update its value
        const input = document.getElementById(key);
        if (input) {
            input.value = filters[key].value;
        }
    });
    
    // Apply the reset filters
    applyFilter();
});

downloadButton.addEventListener("click", () => {
    const link = document.createElement("a");
    link.download = "edited-image.png";
    link.href = imageCanvas.toDataURL();
    link.click();
})

