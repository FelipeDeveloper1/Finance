// Modal content and values
const content = {
    close: document.createElement("span"),
    salarioModalText: document.createTextNode("Adicione o seu salario: "),
    salarioModalTextBox: document.createElement("input"),
    comissaoModalText: document.createTextNode("Adcione comissão: "),
    comissaoModalTextBox: document.createElement("input"),
    submit: document.createElement("input"),
}

// insert data on values
content.salarioModalTextBox.type = "text"
content.close.textContent = "X"
content.submit.type = "submit"



class SalaryModal {
    constructor(ButtonSalario, body, salaryModal) {
        // Variables
        this.ButtonSalario = document.querySelector(ButtonSalario)
        this.body = document.querySelector(body)
        this.salarioModal = document.querySelector(salaryModal)


    }

    // functions
    criar = () => {
        this.salarioModal.replaceChildren()
        this.salarioModal.classList.remove("disable")
            // Creating Modal 
        const contentModal = document.createElement("div")

        // inserting the content on Modal 

        Object.values(content).forEach((data) => {
            contentModal.appendChild(data)
        })

        this.body.appendChild(this.salarioModal)
        this.salarioModal.appendChild(contentModal)


        // inserting style on content

        contentModal.classList.add("contentModal")
        content.submit.classList.add("buttonsubmit")
        console.log(content.submit)

        // eventListener
        content.close.addEventListener('click', () => {
            this.fechar()
        })
    }

    open = () => {
        this.salarioModal.classList.contains("disable") ? this.criar() : console.error('err')

    }

    fechar = () => {
        this.salarioModal.replaceChildren()
        this.salarioModal.classList.add("disable")
        this.salarioModal.remove()

    }
}

// addEventListener






const Modal = new SalaryModal('.btn_salario', 'body', '.salaryModal')
Modal.ButtonSalario.addEventListener('click', () => {
    Modal.open()
    console.log(Modal)
})