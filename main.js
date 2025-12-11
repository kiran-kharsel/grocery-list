// select elements
const itemInput = document.querySelector('.input-form input')
const addBtn = document.querySelector('.input-form button')
const listContainer = document.querySelector('.list-container')


addBtn.addEventListener('click', function(e){
    e.preventDefault()
    let inputValue = itemInput.value;
    if(inputValue === ''){
        return
    } else{
        let div = document.createElement('div')
        div.classList.add('list-item')
        div.innerHTML = `
        <input type="checkbox">
        <p>${inputValue}</p>
        <button>❌</button>
        `;
        listContainer.appendChild(div);
        div.querySelector('button').addEventListener('click', function(){
            div.remove();
        })

        itemInput.value = '';
    }


    console.log(inputValue)
})