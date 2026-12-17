let detector;
export async function predict(canvas, status){
 if(!detector){status('Downloading AI model (first run may take several minutes)…');const {pipeline}=await import('https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.2');detector=await pipeline('image-classification','onnx-community/Deep-Fake-Detector-v2-Model-ONNX',{dtype:'q8',device:'wasm'});}
 const result=await detector(canvas.toDataURL('image/png'),{top_k:2});
 const fake=result.find(x=>/fake|synthetic|manipulated/i.test(x.label));
 if(!fake)throw Error('Model returned unexpected labels: '+JSON.stringify(result));
 return {fake:fake.score,labels:result};
}
