"use client"
import {useState,useEffect} from 'react';

function App(){
  const[name,setName]=useState("");
  const[email,setEmail]=useState("");
  const[editName,setEditName]=useState("");
  const[editEmail,setEditEmail]=useState("");
  const[editId,setEditId]=useState("");
  const[contacts,setContacts]=useState([]);
  const [search, setSearch] = useState("")


  // eslint-disable-next-line react-hooks/immutability
  useEffect(()=>{fetchContact();},[search]);

  const fetchContact=async()=>{
    const r= await fetch(`api/contacts?q=${search}`,{
      method:"GET",
    });
    setContacts(await r.json());
  }

  const addContact=async()=>{
    await fetch("api/contacts",{
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({id:Date.now(),name,email}),
    });  
    setName("");
    setEmail("");
    await fetchContact();
  }

  const editContact=(contact)=>{
    setEditId(contact.id);
    setEditName(contact.name);
    setEditEmail(contact.email);
  }

  const cancelEdit=()=>{
    setEditId("");
    setEditName("");
    setEditEmail("");
  }

  const saveEdit=async()=>{
    await fetch("api/contacts",{
      method:"PUT",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({id:editId,name:editName,email:editEmail}),
    })
    await fetchContact();
  }

  const deleteContact=async(id)=>{
    await fetch("api/contacts",{
      method:"DELETE",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify({id}),
    })
    await fetchContact();
  }

  
  return(
    <>
    <h1>THIS IS CONTACT SEARCH APP-made by nextjs</h1>
    NAME:<input type="text" value={name} onChange={(e)=>setName(e.target.value)}/><br/>
    EMAIL:<input type="email" value={email} onChange={(e)=>setEmail(e.target.value)}/><br/>
    <button onClick={()=>addContact()}>ADD</button><hr/>

    SEARCH:<input type="text" value={search} onChange={(e)=>setSearch(e.target.value)}/><br/>

    <div>
      {contacts.map((contact)=>(
        <div key={contact.id}>
          {editId===contact.id ? (
            <>
            <input type="text" value={editName} onChange={(e)=>setEditName(e.target.value)}/>
            <input type="email" value={editEmail} onChange={(e)=>setEditEmail(e.target.value)}/>
            <button onClick={()=>saveEdit()}>SAVE</button>
            <button onClick={()=>cancelEdit()}>CANCEL</button>
            </>
          ) :(
            <>
             {contact.name}-{contact.email}
          <button onClick={()=>editContact(contact)}>EDIT</button>
          <button onClick={()=>deleteContact(contact.id)}>DELETE</button>
            </>
          )}
         
        </div>
      ))}
    </div>

    </>
  )
}
export default App;