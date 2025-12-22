import { useEffect, useState } from "react";
import AddTodo from "../Components/AddTodo";
import TodoList from "../Components/TodoList";
export default function Home() {
  const [text, setText] = useState("");
  const [toDos, setTodos] = useState([]);
  const [nextId, setNextId] = useState(1);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    getData();
  }, []);

  const getData = async () => {
    const getData = await fetch("http://localhost:3900/get");
    const todo = await getData.json();
    setTodos(todo.find);
  };

  const handleSubmit = async(e) => {

    const createData = await fetch("http://localhost:3900/post"  ,{
      method: "POST",
      headers:{
        "content-type":"application/json",
      },
      body: JSON.stringify({text}),


    });



    e.preventDefault();
    if (text.trim() !== "") {
      setNextId(nextId + 1);
      setTodos([...toDos, { text, id: nextId }]);
      setText("");
    }
  };

  const handleDelete = async (id) => {

       const deleteData = await fetch(`http://localhost:3900/delete/${id}`,{

      method:"delete"
     
    });

    setTodos(toDos.filter((todo) => todo.id !== id));
  };

  const handleSave = (id, newText) => {
    setTodos(
      toDos.map((todo) => (todo.id === id ? { ...todo, text: newText } : todo))
    );
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
  };

  return (
    <div className="mx-auto w-full max-w-2xl p-6">
      <h1 className="text-4xl font-extrabold mb-8 text-center text-gray-800">
        My Todo App
      </h1>
      <AddTodo onSave={handleSubmit} onSet={setText} text={text} />
      <TodoList
        showText={toDos}
        onDeleteHandle={handleDelete}
        onSaveHandle={handleSave}
        onCancelHandle={handleCancel}
        isEditing={isEditing}
      />
    </div>
  );
}
