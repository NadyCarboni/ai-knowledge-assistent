const response = await fetch('http://localhost:3001/chat', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json',
        Accept: 'text/event-stream'
    },
    body: JSON.stringify({ 
        sessionId: 'test-session',
        message: "Quero um suspense parecido com Stephen King",
    })
});


console.log("Status:", response.status);
console.log("Content-Type:", response.headers.get("content-type"));

if (!response.ok) {
  throw new Error(`A requisição falhou: ${response.status}`);
}

if (!response.body) {
  throw new Error("O servidor não retornou um stream");
}

const reader = response.body.getReader();
const decoder = new TextDecoder();

let buffer = '';

while (true) {
  const { done, value } = await reader.read();

  if (done) break;


  const fragment = decoder.decode(value, { stream: true });
  buffer += fragment;

  process.stdout.write(fragment);
}


console.log("\nStream encerrado.");