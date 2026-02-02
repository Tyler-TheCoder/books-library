# Commands and functions

## JS
`dialog` open a pop op window 
`dialog.showModal()` Modal (blocks background)
`dialog.show()`   Non-modal (doesn't block)
`dialog.close('value') ` Close with return value
`dialog.returnValue`  stores how it was closed (from `value=""` in a button)
    if the user typed `esc` it returns an empty string
`elem.document.createElement("element")` create an element in html
`container.append(elem)` add the created >element to the container (to the DOM)



## CSS 
`dialog::backdrop` allow us to style the background behind the dialog





# Ideas
- when the user click outside the dialog it get closed
```js
dialog.addEventListener('click', (e) => {
  // Check if clicked on the backdrop (not inside the dialog content)
  if (e.target === dialog) {
    dialog.close('cancelled');
  }
});
```

- to add the functionality delete
  Instead of adding a click listener to each delete button individually, we add ONE listener to the `library` container that listens for ALL clicks inside it.
```js
library.addEventListener('click', (e) => {
  // Check if the clicked element is the delete button or its SVG child
  if (e.target.closest('.delete')) {
    // Find the card and remove it
    e.target.closest('.book-card').remove();
  }
});
```

- to make a container wrapped in a link we use 
```CSS
a {
  text-decoration: none; /* Remove underline */
  color: inherit; /* Keep original text color */
  display: block; /* Makes the entire area clickable */
}
```
