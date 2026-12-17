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
const RULES = {
    decimal:     [/^[0-9]*$/,          "Decimal uses only 0-9."],
    hexadecimal: [/^(0x)?[0-9a-f]*$/i, "Hexadecmial uses only 0-9 and A-F."],
    binary:      [/^[01]*$/,           "Binary uses only 0 and 1."],
    octal:       [/^[0-7]*$/,          "Octal uses only 0-7."]
}
const inputs = document.querySelectorAll(".converter input")

inputs.forEach(input => {
    input.addEventListener("input", () => {

        // Clear errors from all other inputs
        inputs.forEach(observedInput => {
            if (observedInput !== input) {
                document.getElementById(observedInput.id + "Error").textContent = ""
                observedInput.removeAttribute("aria-invalid")
            }
        })

        if (showError(input)) {
            inputs.forEach(observedInput => {
                if (observedInput !== input)
                    observedInput.value = ""
            })
        } else {
            addConversions(input.id, input.name)
        }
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

function showError(input) {
    const [pattern, message] = RULES[input.name]
    const isBad = !pattern.test(input.value)

    input.setAttribute("aria-invalid", isBad)
    document.getElementById(input.id + "Error").textContent = isBad ? message : ""
    return isBad
}
