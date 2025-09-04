const express = require("express");

const {connectToMongoDB} = require("./config/database.js")

const URL = require('./models/url.models.js')

require("dotenv").config();
const app = express();

const urlRoute = require('./routes/ShortUrl.js')

app.use(express.json());
app.use(express.urlencoded({ extended: true })); 

app.use("/url", urlRoute);

app.get('/:shortId',async (req,res) => {
    const shortId = req.params.shortId;
  const entry =  await URL.findOneAndUpdate({
        shortId
    }, { $push: {
        visitHistory: {
            timestamp: Date.now(),
        }
    }

    })
    res.redirect(entry.redirectURL)
})

const PORT = process.env.PORT || 8001;

connectToMongoDB('mongodb://localhost:27017/short-url')
.then(() => console.log('Mongodb connected'))

app.listen(PORT, () => console.log(`Server Started at PORT: ${PORT}`))