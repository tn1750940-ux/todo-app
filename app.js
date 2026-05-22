const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addButton');
const taskList = document.getElementById('taskList');

addButton.addEventListener('click', function() {
    const taskText = taskInput.value.trim();
    if (taskText !== '') {
        const li = document.createElement('li');
        li.textContent = taskText + ' '; 
        
        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = '[X]';
        deleteBtn.style.backgroundColor = '#ff4d4d';
        deleteBtn.style.padding = '5px 10px';
        
        deleteBtn.addEventListener('click', function() {
            li.remove();
        });
        
        li.appendChild(deleteBtn);
        taskList.appendChild(li);
        taskInput.value = '';
    }
});  