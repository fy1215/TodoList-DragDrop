let input = document.getElementById('input');
let add = document.getElementById('add');
let deleteBtn = document.getElementsByClassName('delete');
let check = document.getElementsByClassName('check');
let list = document.getElementById('list');
let todo = JSON.parse(localStorage.getItem('todo')) || {};
let obj = {};
let draggedEl = null;

document.addEventListener('DOMContentLoaded', () => {
    Object.keys(todo).forEach(id => addDom(id));
    Object.keys(todo).forEach((id, index) => {
        obj[id] = check[index].checked;
    });
    Array.from(document.getElementsByClassName('item')).forEach(item => {
        addDragEvents(item);
    });
});

let addDom = (id) => {
    list.insertAdjacentHTML('beforeend', `<div class="item" draggable="true"><input type="checkbox" class="check" ${todo[id] ? 'checked' : ''}>
        <span>${id}</span>
        <button class="delete">[削除]</button></div>`);
}

add.addEventListener('click', () => {
    if (input.value !== '') {
        addDom(input.value);
        addDragEvents(list.lastChild);
        obj[input.value] = false;
        localStorage.setItem('todo', JSON.stringify(obj));
        input.value = '';
        input.placeholder = 'やることを入力'
    } else {
        input.placeholder = '入力されていません'
    }
});

list.addEventListener('click', (e) => {
    if (e.target.className === 'check') {
        obj[e.target.nextElementSibling.textContent] = e.target.checked;
        localStorage.setItem('todo', JSON.stringify(obj));
    }
    if (e.target.className === 'delete') {
        e.target.parentElement.remove();
        delete obj[e.target.parentElement.querySelector('span').textContent];
        localStorage.setItem('todo', JSON.stringify(obj));
    }
});


function addDragEvents(item) {
    item.addEventListener('dragstart', (e) => {
        if (e.target.matches('input, button')) {
            e.preventDefault();
            return;
        }
        draggedEl = e.currentTarget;
        draggedEl.style.opacity = '0.5';
    });

    item.addEventListener('dragend', (e) => {
        e.currentTarget.style.opacity = '1';
    });

    item.addEventListener('dragover', (e) => {
        e.preventDefault();
    });

    item.addEventListener('drop', (e) => {
        e.preventDefault();
        const dropTarget = e.currentTarget;
        const rect = dropTarget.getBoundingClientRect();
        const center = rect.top + rect.height / 2;

        if (draggedEl && draggedEl !== dropTarget) {
            if (e.clientY < center) {
                dropTarget.parentNode.insertBefore(draggedEl, dropTarget);
            } else {
                dropTarget.parentNode.insertBefore(draggedEl, dropTarget.nextElementSibling);
            }
                    obj = {}
        Array.from(document.getElementsByClassName('item')).forEach(item => {
            obj[item.querySelector('span').textContent] = item.querySelector('.check').checked
        })
        localStorage.setItem('todo', JSON.stringify(obj));
        }

    });
}

