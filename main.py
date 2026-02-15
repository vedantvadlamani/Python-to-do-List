from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List

app = FastAPI()

# Allow frontend connection
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage
todos = []

class Todo(BaseModel):
    id: int
    task: str

# CREATE
@app.post("/todos")
def create_todo(todo: Todo):
    todos.append(todo)
    print("Added:", todo)
    return todo

# READ
@app.get("/todos", response_model=List[Todo])
def get_todos():
    print("Current Todos:", todos)
    return todos

# UPDATE
@app.put("/todos/{todo_id}")
def update_todo(todo_id: int, updated: Todo):
    for index, todo in enumerate(todos):
        if todo.id == todo_id:
            todos[index] = updated
            print("Updated:", updated)
            return updated
    return {"message": "Not found"}

# DELETE
@app.delete("/todos/{todo_id}")
def delete_todo(todo_id: int):
    global todos
    todos = [todo for todo in todos if todo.id != todo_id]
    print("Deleted ID:", todo_id)
    return {"message": "Deleted"}
