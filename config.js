// 누구나 볼 수 있어도 되는 공개 키. 기록은 비밀번호나 연결된 태블릿으로만 열린다
const BE={url:'https://radhzmwcevxzgmqelgfe.supabase.co',key:'sb_publishable_99kG-Kfni3QFteIq5iLkKA_Wq7E6hfc'};
const rpc=async(f,a)=>{const r=await fetch(BE.url+'/rest/v1/rpc/'+f,{method:'POST',headers:{apikey:BE.key,'Content-Type':'application/json'},body:JSON.stringify(a)});if(!r.ok)throw Error('HTTP '+r.status);return r.json()};
