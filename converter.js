const RADIX = {
    binary: 2,
    octal: 8,
    decimal: 10,
    hexadecimal: 16
}
const INPUT_IDS = {
    binary: "binaryValue",
    octal: "octalValue",
    decimal: "decimalValue",
    hexadecimal: "hexValue"
}

const inputs = document.querySelectorAll(".converter input")

inputs.forEach(input => {
    input.addEventListener("input", () => {
        addConversions(input.id, input.name)
    })
})

function convertBase(value, fromBase, toBase) {
    const decimalNumber = parseInt(value, RADIX[fromBase])

    if (isNaN(decimalNumber))
        return ""

    const converted = decimalNumber.toString(RADIX[toBase]).toUpperCase()

    return toBase === "hexadecimal" ? "0x" + converted : converted
}

function addConversions(id, inputBase) {
    const rawValue = document.getElementById(id).value

    Object.entries(INPUT_IDS).forEach(([base, inputId]) => {
        if (base === inputBase)
            return

        updateField(inputId, () => convertBase(rawValue, inputBase, base))
    })
}

function updateField(id, converter) {
    const valueField = document.getElementById(id)
    valueField.value = converter()
}
