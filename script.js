// Select UL using querySelector and the button
const list = document.querySelector('#items');
const addBtn = document.querySelector('#add-btn');

addBtn.addEventListener('click', () => {
    // Determine the next sequence number (position in the list)
    const nextIndex = list.children.length + 1;

    // Create a new <li> and set its text
    const li = document.createElement('li');
    li.textContent = 'New Item';

    // Apply styles based on odd/even sequence number
    if (nextIndex % 2 === 1) {
        // Odd → bold + blue
        li.style.fontWeight = 'bold';
        li.style.color = 'blue';
        li.style.fontStyle = 'normal'; // ensure not italic
    } else {
        // Even → italic + red
        li.style.fontStyle = 'italic';
        li.style.color = 'red';
        li.style.fontWeight = 'normal'; // ensure not bold
    }

    // Add the new item to the list
    list.appendChild(li);
});