const express = require("express")
const app = express();
const port = 3001;

const urlRoute = require("./routes/url.route")
app.use("/url",urlRoute)


app.listen(port,()=>{console.log(`server started at port ${port}`);
})