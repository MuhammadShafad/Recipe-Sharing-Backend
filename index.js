const jsonServer = require('json-server')

const recepieServer = jsonServer.create()

const middleware = jsonServer.defaults()

const router = jsonServer.router('db.json')

recepieServer.use(middleware)
recepieServer.use(router)

const PORT = 4000 || process.env.PORT

recepieServer.listen(PORT, () => {
    console.log(`server running successfully at port number ${PORT}`);

})