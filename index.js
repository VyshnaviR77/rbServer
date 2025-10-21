// import json-server library
const jsonSever = require('json-server')

// create a server instance
const rBuilderServer = jsonSever.create()

// tell json server to use db json as its data source
const router = jsonSever.router('db.json')

//add useful middlewares -cors,logging etc
const middleware = jsonSever.defaults()

// tell  the server to use router and middleware 
rBuilderServer.use(middleware)
rBuilderServer.use(router)


// set the port
const PORT = process.env.PORT || 3000

// define the port in which the server to run  
rBuilderServer.listen(PORT, () => {
    console.log(`rbServer running at port ${PORT} and waiting for client request`);

})



