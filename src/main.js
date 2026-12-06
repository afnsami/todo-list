// IMPORT
import "./styles.css";
import { createProjectButtonClicked, deleteProjectButton, restoreProjects } from "./Project.js";
import { todoCheckedListener, todoDeleteButtonListener, projectSelectUpdate, restoreTodos } from './Todo.js';
import { addNoteButtonClicked, formAddButtonClicked, cancelButtonClicked } from "./form.js";


createProjectButtonClicked();


todoCheckedListener();


restoreProjects();


projectSelectUpdate();


restoreTodos();


todoDeleteButtonListener();


deleteProjectButton();


// FORM
addNoteButtonClicked();

formAddButtonClicked();

cancelButtonClicked();