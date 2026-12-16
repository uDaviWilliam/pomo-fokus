const form = document.querySelector('.task-form')

const todos = []

form.addEventListener('submit', (event) => {

    event.preventDefault()

    const formData = new FormData(form)

    const todo = {
        id: Date.now(),
        description: formData.get('task'),
        completed: false
    }

        todos.push(todo);

        form.reset()

        console.log(todos)
})