const genBtn = document.getElementById('generate');
const promptEl = document.getElementById('prompt');
const outputs = document.getElementById('outputs');
const modeEl = document.getElementById('mode');


genBtn.addEventListener('click', async () => {
const prompt = promptEl.value.trim();
if(!prompt) return alert('Please type a prompt');


const mode = modeEl.value;
genBtn.disabled = true; genBtn.textContent = 'Generating...';


try{
const res = await fetch('/api/generate', {
method:'POST',
headers:{'Content-Type':'application/json'},
body: JSON.stringify({prompt, mode})
});
const data = await res.json();
// expected data.outputs = [{type:'image', url:'...'}]
data.outputs.forEach(o => renderOutput(o));
}catch(err){
console.error(err); alert('Error generating');
}finally{
genBtn.disabled = false; genBtn.textContent = 'Generate';
}
});


function renderOutput(o){
const card = document.createElement('div'); card.className='output-card';
if(o.type === 'image'){
const img = document.createElement('img'); img.src = o.url; card.appendChild(img);
} else if(o.type === 'video'){
const v = document.createElement('video'); v.src = o.url; v.controls = true; card.appendChild(v);
}
outputs.prepend(card);
}