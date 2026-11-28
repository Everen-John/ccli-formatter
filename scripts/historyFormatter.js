let loaded = false;
const pElement = document.createElement("p")
pElement.className = "formattedCCLI border border-gray-600"
pElement.style.borderRadius = "4px"
pElement.style.padding = "1rem"
const container = document.createElement("div")
container.style.border = "thin solid #00a3e0"
container.style.borderRadius = "4px"
container.style.padding = "1rem 1rem 0.4rem 1rem"
container.style.marginTop = "1.5rem"
container.style.cursor = "pointer"
container.onclick = function () {
    navigator.clipboard.writeText(pElement.innerText)
}

const title = document.createElement("h4")
title.innerText = "✨✨ CCLI Formatter ✨✨"

const clickToCopyText = document.createElement("p")
clickToCopyText.style.fontSize = "12px"
clickToCopyText.innerText = "📋 Click to copy"

const helpline = document.createElement("p")
helpline.style.fontSize = "12px"
helpline.innerText = `Bugs? Don't hesitate to shoot me a message!
📧 everen.john@gmail.com
`


const creation = document.createElement("p")
creation.style.fontSize = "16px"
creation.style.color = "gray"
creation.style.fontStyle = "italic"
creation.innerText = "Philippians 4:20: To our God and Father be glory forever and ever. Amen."


container.appendChild(title)
container.appendChild(clickToCopyText)
container.appendChild(pElement)
container.appendChild(helpline)
container.appendChild(creation)
const delay = ms => new Promise(res => setTimeout(res, ms));
// Each field in the modal is a block whose first child holds an uppercase label
// (e.g. "Authors", "CCLI Song #", "Copyrights") followed by the value.
const getField = (modal, label) => {
    const labelEl = [...modal.querySelectorAll("div.uppercase")]
        .find(el => el.textContent.trim().toLowerCase() === label.toLowerCase())
    if (!labelEl) return null
    const block = labelEl.parentElement.parentElement
    // innerText = "LABEL\nvalue line 1\nvalue line 2..." -> drop the label line
    return block.innerText.split("\n").slice(1).map(s => s.trim()).filter(Boolean)
}

const inject = () => {
    const modal = document.getElementById("ModalSongInfo")
    if (!modal || !modal.open) return // modal not showing; nothing to do

    const modalBox = modal.querySelector(".modal-box")
    const titleEl = modal.querySelector(".modal-box h3")
    const author = getField(modal, "Authors")
    const ccli = getField(modal, "CCLI Song #")
    const copyrights = getField(modal, "Copyrights")
    if (!modalBox || !titleEl || !author || !ccli || !copyrights) return // still loading

    pElement.innerText = `${titleEl.innerText.trim()} - ${author.join(", ")}
        ${copyrights[0]}
        Used by Permission, CCLI #${ccli[0]}`

    if (container.parentElement !== modalBox) {
        const actions = modalBox.querySelector(".modal-action")
        modalBox.insertBefore(container, actions)
    }
}

const init = async () => {
    await delay(5000)
    while (true) {
        try {
            await delay(2000)
            inject()
        }
        catch (e) {
            console.log(e)
        }
    }
}
init()

