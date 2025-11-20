/**
 * This function saves the array of TODO lists to browser's local storage
 * @param {*} lists array of Todo lists to be saved in browsers storage
 */
function saveTodoLists(lists) {
    localStorage.setItem('todolists', JSON.stringify(lists));
}

/**
 * This function retrieves all todo lists from localstorage
 * @returns Array of lists or empty array if nothing is stored
 */
function loadTodoLists() {
    const stored = localStorage.getItem('todolists');
    return stored ? JSON.parse(stored) : [];
}

/**
 * this function finds and returns a specific TODO list by its ID
 * @param {*} id the id of the todo list we want to find and return
 * @returns the todolist with matching id
 */
function getTodoListById(id) {
    const lists = loadTodoLists();
    return lists.find(list => list.id === id);
}
/**
 * This function updates an existing todolist in localstorage by:
 *  loading all lists, finding the index of the lit to update,
 *  and replacing it before saving back to local storage.
 * @param {*} id 
 * @param {*} updatedList 
 */
function updateTodoList(id, updatedList) {
    const lists = loadTodoLists();
    const index = lists.findIndex(list => list.id === id);
    if (index !== -1) {
        lists[index] = updatedList;
        saveTodoLists(lists);
    }
}