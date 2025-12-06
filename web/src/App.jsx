import React, {useEffect, useState} from "react";
export default function App(){
  const [rows, setRows] = useState([]);
  useEffect(()=> {
    fetch("/api/findings").then(r=>r.json()).then(setRows).catch(()=>setRows([]));
  },[]);
  return <div style={{padding:20,fontFamily:'Arial,Helvetica,sans-serif'}}>
    <h1>HackSmith Sentinel - Findings</h1>
    <table border="1" cellPadding="6" cellSpacing="0">
      <thead><tr><th>File</th><th>Rule</th><th>Excerpt</th></tr></thead>
      <tbody>
        {rows.map(r => <tr key={r.id}><td style={{maxWidth:400,overflow:'hidden'}}>{r.file}</td><td>{r.rule}</td><td>{r.excerpt}</td></tr>)}
      </tbody>
    </table>
  </div>
}
