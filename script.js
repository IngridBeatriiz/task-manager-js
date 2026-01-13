const input = document.getElementById ('taskInput');
const button = document.getElementById ('addTask');
const list = document.getElementById ('taskList');


button.addEventListener ('click', () => {
    const text = input.value;

    if (text === '') return;


    const li = document.createElement ('li');
    li.textContent = text;


    li.addEventListener('click', () => {
        li.style.TextDecoration = 'Line-through';
    })


    list.appendChild(li);
    input.value = ''
});










