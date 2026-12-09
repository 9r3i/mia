// worker.js
self.onmessage = async function (event) {
  const inputData = event.data,
    error={error:true};

  let res=await fetch(inputData).then(r=>r.text()).catch(e=>error);

  // Send the result back to the main thread
  self.postMessage(res);
};
