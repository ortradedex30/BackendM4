//setup...
const express = require("express")
var cors = require('cors')
// //activate or tell this app variable to be an express server


const bodyParser = require("body-parser")
const song = require("./models/songs")
const app = express()
app.use(cors())

app.use(bodyParser.json())
const router = express.Router()


//grab all the songs in a database
router.get("/songs", function (req, res) {
    let query = {}
    if (req.query.genre) {
        query = { genre: req.query.genre }
    }

    //to find all songs in a database use the find() method built into mongoose
    Song.find(query, function (err, songs) {
        if (err) {
            res.starus(400).send(err)
        }
        else {
            res.json(songs)
        }
    })

})




// //making an api using routes
// //routes are used to handle browser requests

// router.get("/songs",function(req,res){
//     const songs = {
//         title: "uptown Funk",
//         artist: "Bruno Mars",
//         popularity: 10,
//         genre: ["funk", "boogie"]
//     }

//     res.json(songs)
// })

// //all requests that usually use an api start with localhost:3000/api/songs
app.use("/api", router)
app.listen(3000)