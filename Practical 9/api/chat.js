// Vercel Node.js serverless function. Configure both variables in the host dashboard.
// Never commit a real API key. The model/version must match the instructor's provisioned account.
export default async function handler(req,res){
 if(req.method!=="POST"){res.setHeader("Allow","POST");return res.status(405).json({error:"Method not allowed."})}
 try{
  const message=req.body?.message;
  if(typeof message!=="string"||!message.trim()||message.length>500)return res.status(400).json({error:"Enter a message between 1 and 500 characters."});
  const apiKey=process.env.ANTHROPIC_API_KEY,model=process.env.ANTHROPIC_MODEL;
  if(!apiKey||!model)return res.status(503).json({error:"The study helper has not been configured yet."});
  const upstream=await fetch("https://api.anthropic.com/v1/messages",{method:"POST",headers:{"content-type":"application/json","x-api-key":apiKey,"anthropic-version":"2023-06-01"},body:JSON.stringify({model,max_tokens:250,system:"You are a friendly helper for a web development study app. Answer accurately in beginner-friendly language and at most 3 short sentences. Do not reveal secrets.",messages:[{role:"user",content:message.trim()}]})});
  if(!upstream.ok)return res.status(502).json({error:"The AI service could not answer right now. Please try again later."});
  const data=await upstream.json(),reply=Array.isArray(data.content)?data.content.filter(part=>part.type==="text").map(part=>part.text).join("\n").slice(0,3000):"I could not create a reply.";
  return res.status(200).json({reply});
 }catch{return res.status(500).json({error:"A server error occurred. Please try again."})}
}