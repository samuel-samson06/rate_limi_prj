const express = require("express");
const app = express();
const PORT = 5000;
const rateIpStore = {};


app.get("/",(req,res)=>{
    res.send("Welcome to the API Rate Limiting Project");
});


app.get("/api/endpoint",(req,res)=>{
    app.set("trust proxy", true); 
    const ip = req.ip;
    const currentTime = Date.now();

    if(!rateIpStore[ip]){
        rateIpStore[ip] = {
            count:1, timeStamp: currentTime
        };
    }else{
        if(rateIpStore[ip].count<5){
            rateIpStore[ip].count +=1;
        }else{
            const timeDifference = (currentTime - rateIpStore[ip].timeStamp)/1000;
            if(timeDifference<60){
                return res.status(429).send("Too many requests - try again later");
            }else{
                rateIpStore[ip].count = 1;
                rateIpStore[ip].timeStamp = currentTime;
            }
        }

    }

    console.log(`Rate Monitor::: IP: ${ip}, Count: ${rateIpStore[ip].count}, TimeStamp: ${new Date(rateIpStore[ip].timeStamp).toISOString()}`);
    res.send("This is a rate limited API endpoint");
})

app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`);
})



