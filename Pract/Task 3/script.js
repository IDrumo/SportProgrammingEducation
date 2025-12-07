function addItem() {
    const list = document.getElementById('list');
    const newItem = document.createElement('li');
    newItem.textContent = 'Новый элемент';
    list.appendChild(newItem);
}