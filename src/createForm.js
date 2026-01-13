export function createForm(id, sections, inputType, inputName, values, functions) {
    const forms = document.getElementById('forms')
    console.log(forms);
    if (document.getElementById(id)) {
        return;
    }
        const container = document.createElement('div')
        container.setAttribute('id', id)
        for (let i=0; i<sections;i++){
            const section = document.createElement('div')
            section.setAttribute('class', 'section')
            const firstDiv = document.createElement('div')
            const label = document.createElement('label')
            label.textContent = inputName[i]
            const inputColor = document.createElement('input')
            inputColor.type = 'color'
            firstDiv.append(label)
            firstDiv.append(inputColor)
            section.append(firstDiv)
            const inputInfo = document.createElement('input')
            inputInfo.type = inputType[i]
            inputInfo.value = values[i]
            inputInfo.setAttribute('class', 'input')
            inputInfo.addEventListener('change', e =>{
                functions[i](e.target.value)
            })
            section.append(inputInfo)
            container.append(section)
        }
        forms.append(container)

}