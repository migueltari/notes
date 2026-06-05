const express = require('express')
const app = express()

app.use(express.json())

//Hemos instalado cors en la raíz del servidor.
//Con estas líneas podemos saltarnos la política
//del mismo origen y que un frontend con un origen
//distinto que nuestro backend acceda a los datos.
//Ahora en Access-Control-Allow-Origin de los 
//Headers del servidor aparece un *
const cors = require('cors')
app.use(cors())

//Con este middleware las petición http://localhost/3001
//mostrará la página del frontend (el archivo index.html
//del directorio dist que hemos copiado en la raíz
//del backend) y serán manejadas por el código del
//frontend (que está en el directorio assets, dentro
//del directorio dist)
//Peticiones a http://localhost/3001/api/notes serán
//manejadas por el backend.
//Todo lo anterior para desplegar la aplicación en un
//servicio de hosting: desplegamos el backend junto con
//todo lo necesario que hace funcionar el frontend
//(el contenido del directorio dist)
app.use(express.static('dist'))

let notes = [
    {
        id: "1",
        content: "HTML is easy",
        important: true
    },
    {
        id: "2",
        content: "Browser can execute only JavaScript",
        important: false
    },
    {
        id: "3",
        content: "GET and POST are the most important methods of HTTP protocol",
        important: true
    }
    ]

    const generateId = () => {
        const maxId = notes.length > 0
            ? Math.max(...notes.map(n => Number(n.id)))
            : 0
        return String(maxId + 1)
    }

    app.get('/', (request, response) => {
        response.send('<h1>Hello World!</h1>')
    })

    app.get('/api/notes', (request, response) => {
        response.json(notes)
    })

    app.get('/api/notes/:id', (request, response) => {
        const id = request.params.id
        const note = notes.find(note => note.id === id)

        if (note) {
            response.json(note)
        } else {
            response.statusMessage = "La nota solicitada no existe",
            response.status(404).end()
        }
    })

    app.delete('/api/notes/:id', (request, response) => {
        const id = request.params.id
        notes = notes.filter(note => note.id !== id)

        response.status(204).end()
    })

    app.post('/api/notes', (request, response) => {
        const body = request.body

        if (!body.content) {
            return response.status(400).json({ 
            error: 'content missing' 
            })
        }

        const note = {
            content: body.content,
            important: body.important || false,
            id: generateId(),
        }

        notes = notes.concat(note)

        response.json(note)
    })

    /*
    const PORT = 3001
    app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`)
    })
    */

    //Una vez subido el proyecto a GitHub lo conectamos
    //a Render y añadimos estas líneas de código
    const PORT = process.env.PORT || 3001
    app.listen(PORT, '0.0.0.0', () => {
        console.log(`Server running on port ${PORT}`)
    })


