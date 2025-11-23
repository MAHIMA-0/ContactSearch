let contacts=[];

export async function GET(req){
    const url=new URL(req.url);
    const q=url.searchParams.get("q")?.toLowerCase() || "" ;
    const filter=contacts.filter((c)=>c.name.toLowerCase().includes(q))
    return Response.json(filter);
}

export async function POST(req){
    const r=await req.json();
    contacts.push({id:r.id,name:r.name,email:r.email});
    return Response.json({success:true});
}

export async function PUT(req){
    const r=await req.json();
    contacts=contacts.map((c)=>c.id==r.id ? {...c,name:r.name,email:r.email}: c );
    return Response.json({success:true});
}

export async function DELETE(req){
    const r=await req.json();
    contacts=contacts.filter((c)=>c.id!=r.id);
    return Response.json({success:true}); 
}

