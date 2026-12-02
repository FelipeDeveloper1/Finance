// Modal content and values
const content = {

}


// class Modal
class SalaryModal {
    constructor(btnSalario, body, modal, modal_close) {
        this.btnSalario = document.querySelector(btnSalario)
        this.body = document.querySelector(body)
        this.modal = document.querySelector(modal)
        this.modal_close = document.querySelector(modal_close)


        //event listener
        this.modal_close.addEventListener('click', () => {
            this.closed()
        })
    }

    // Function


    open = () => {
        this.modal.showModal()

    }

    closed = () => {
        this.modal.close()
    }

    // EventListeners


}










const Modal = new SalaryModal('.btn_salario', 'body', '.modal', '.modal_close')
Modal.btnSalario.addEventListener('click', () => {
    Modal.open()
})