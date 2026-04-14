
import { useState } from "react";
import "./App.css";
import React from "react";

let uid = 0;

function Todo() {
  const [todoList, setTodoList] = useState([]);
  const [todoName, setTodoName] = useState("");

  //  NEW STATES FOR EDIT
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState("");

  const handleAdd = () => {
    // let prev = [...todoList]; 
    // prev.push({  id: ++uid, name: todoName, // }); 
    // setTodoList(prev);

    setTodoList([...todoList, { id: ++uid, name: todoName }]);
    setTodoName("");
  };

  const handleDelete = (idx, ids) => {
    // let prev = [...todoList]; 
    // prev.splice(idx,1);
    //  setTodoList(prev);

    setTodoList(todoList.filter((el) => el.id !== ids));
  };

  // EDIT HANDLER
  const handleEdit = (id, name) => {
    setEditId(id);
    setEditText(name);
  };

  //  UPDATE HANDLER
  const handleUpdate = () => {
    const updatedList = todoList.map((el) => {
      if (el.id === editId) {
        return { ...el, name: editText };
      }
      return el;
    });

    setTodoList(updatedList);
    setEditId(null);
    setEditText("");
  };

  return (
    <div className="App bg-gray-100 min-h-screen flex justify-center pt-10">
      <div>
        <h1 className="text-2xl font-bold mb-4 text-center">
          Use Array as State in React
        </h1>

        <div className="bg-white p-4 rounded shadow w-[300px]">
          <h2 className="mb-2 font-semibold text-center">Todo notes</h2>

          <input
            type="text"
            className="border p-1 w-full mb-2"
            value={todoName}
            onChange={(e) => setTodoName(e.target.value)}
          />

          <button
            onClick={handleAdd}
            className="bg-gray-300 px-3 py-1 rounded w-full"
          >
            Add Notes
          </button>

          {/*  LIST */}
          <ul>
            {todoList.map((el, i) => {
              return (
                <React.Fragment key={i}>
                  <li className="flex justify-between items-center bg-white px-3 py-2 mb-2 rounded shadow-sm">

                    {editId === el.id ? (
                      <>
                        <input
                          value={editText}
                          onChange={(e) => setEditText(e.target.value)}
                          className="border px-2 py-1 mr-2"
                        />

                        <button
                          onClick={handleUpdate}
                          className="text-green-600 text-sm"
                        >
                          Save
                        </button>
                      </>
                    ) : (
                      <>
                        <span>{el.name}</span>

                        <div className="flex gap-2">
                          <button
                            onClick={() => handleEdit(el.id, el.name)}
                            className="text-blue-500 text-sm"
                          >
                            Edit
                          </button>

                          <button
                            onClick={() => handleDelete(i, el.id)}
                            className="text-red-500 text-sm font-medium hover:text-red-700"
                          >
                            Delete
                          </button>
                        </div>
                      </>
                    )}

                  </li>
                </React.Fragment>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Todo;




