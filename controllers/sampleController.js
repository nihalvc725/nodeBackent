const sampleController = {
    sample:(req,res)=>{
        res.send("welcome user")
    },

    name:(req,res)=>{
        const name = "Nihal"
        res.send(name)
    }
    
}
module.exports = sampleController