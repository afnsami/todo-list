// IMPORT
import "./styles.css";
import { createProjectButtonClicked, deleteProjectButton, restoreProjects } from "./Project.js"
import { todoCheckedListener, todoDeleteButtonListener, projectSelectUpdate, restoreTodos } from './Todo.js'
import { addNoteClicked, formAddButtonClicked, cancelButtonClicked } from "./form.js"


createProjectButtonClicked();


todoCheckedListener();


restoreProjects();


projectSelectUpdate();


restoreTodos();


deleteProjectButton();


todoDeleteButtonListener();


// FORM
addNoteClicked();

formAddButtonClicked();

cancelButtonClicked();