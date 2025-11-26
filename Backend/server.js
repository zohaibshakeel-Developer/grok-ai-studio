require('dotenv').config();
const express = require('express');
const Replicate = require('replicate');
const cors = require('cors');
const fs = require('fs');
const path = require('path');


const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname,'../frontend')));


const replicate = new Replicate({auth: process.env.REPLICATE_API_KEY});


app.post('/api/generate', async (req, res) => {
const {prompt, mode} = req.body;
if(!prompt) return res.status(400).json({error:'missing prompt'});


try{
if(mode === 'image'){
// Example: run a Stable Diffusion model
const output = await replicate.run(
"stability-ai/stable-diffusion-2-1", {
input: {prompt, width:768, height:768}
}
);
// `output` may be a URL or an array of URLs depending on model
const urls = Array.isArray(output) ? output : [output];
return res.json({outputs: urls.map(u => ({type:'image', url:u}))});
} else if(mode === 'video'){
// Example: run a short text-to-video model (model id may vary)
const output = await replicate.run(
"some-video-model/video-model-id", {input:{prompt, length_seconds:6}}
);
return res.json({outputs:[{type:'video', url: output} ]});
}
res.status(400).json({error:'unknown mode'});
}catch(err){
console.error(err);
res.status(500).json({error:err.message||String(err)});
}
});


const port = process.env.PORT || 5000;
app.listen(port, ()=>console.log(`Server listening ${port}`));
