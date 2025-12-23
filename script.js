const filters = {
    brightness: {
        value: 100,
        unit: "%",
        min: 0,
        max: 200
    },
    contrast: {
        value: 100,
        unit: "%",
        min: 0,
        max: 200
    },
    exposure: {
        value: 100,
        unit: "%",
        min: 0,
        max: 200
    },
    saturation: {
        value: 100,
        unit: "%",
        min: 0,
        max: 200
    },
    hueRotation: {
        value: 0,
        unit: "deg",
        min: 0,
        max: 360
    },
    blur: {
        value: 0,
        unit: "px",
        min: 0,
        max: 20
    },
    grayscale: {
        value: 0,
        unit: "%",
        min: 0,
        max: 100
    },
    sepia: {
        value: 0,
        unit: "%",
        min: 0,
        max: 100
    },
    opacity: {
        value: 100,
        unit: "%",
        min: 0,
        max: 100
    },
    invert: {
        value: 0,
        unit: "%",
        min: 0,
        max: 100
    },
}

const imageCanvas = document.getElementById("image-canvas")
const imageInput = document.querySelector("#image-input")
const ctx = imageCanvas.getContext("2d")
let file = null
let image = null

function createFilterElement(name, unit = "%", value, min, max) {

    const div = document.createElement("div")
    div.classList.add("filter")

    const input = document.createElement("input")
    input.type = "range"
    input.name = name
    input.min = min
    input.max = max
    input.value = value
    input.id = name

    const p = document.createElement("p")
    p.innerText = name

    div.appendChild(p)
    div.appendChild(input)

    input.addEventListener("input", (event) => {
        filters[name].value = input.value
        applyFilters();
    })

    return div
}


Object.keys(filters).forEach((key) => {
    const filter = filters[key]
    const filterElement = createFilterElement(key, filter.unit, filter.value, filter.min, filter.max)
    document.querySelector(".filters").appendChild(filterElement)
})


imageInput.addEventListener("change", (event) => {
    const file = event.target.files[0]
    const imagePlaceholder = document.querySelector(".placeholder")
    imagePlaceholder.style.display = "none"


    const img = new Image()
    img.src = URL.createObjectURL(file)

    img.onload = () => {
        image = img
        imageCanvas.width = img.width
        imageCanvas.height = img.height
        ctx.drawImage(img, 0, 0)
        imageCanvas.style.display = "block"

    }
})

function applyFilters() {
    if (!image) return

    const filterMap = {
        brightness: "brightness",
        contrast: "contrast",
        exposure: "brightness",
        saturation: "saturate",
        hueRotation: "hue-rotate",
        blur: "blur",
        grayscale: "grayscale",
        sepia: "sepia",
        opacity: "opacity",
        invert: "invert",
    }

    let filterString = ""

    Object.keys(filters).forEach((key) => {
        if (filterMap[key]) {
            filterString += `${filterMap[key]}(${filters[key].value}${filters[key].unit}) `
        }
    })

    ctx.filter = filterString
    ctx.drawImage(image, 0, 0)
}

document.getElementById("reset-btn").addEventListener("click", () => {
    if (!image) return

    const defaults = {
        brightness: 100,
        contrast: 100,
        exposure: 100,
        saturation: 100,
        hueRotation: 0,
        blur: 0,
        grayscale: 0,
        sepia: 0,
        opacity: 100,
        invert: 0
    }

    Object.keys(filters).forEach(key => {
        if (defaults[key] !== undefined) {
            filters[key].value = defaults[key]
            const input = document.getElementById(key)
            if (input) {
                input.value = defaults[key]
            }
        }
    })

    applyFilters()
})

document.getElementById("download-btn").addEventListener("click", () => {
    if (!image) return

    const link = document.createElement("a")
    link.download = "edited-image.png"
    link.href = imageCanvas.toDataURL()
    link.click()
})