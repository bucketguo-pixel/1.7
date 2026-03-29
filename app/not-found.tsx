import Link from "next/link";

export default function NotFound() {
  return (
    <div style={{padding:"80px 24px", background:"#f6f1e8", minHeight:"100vh"}}>
      <div style={{maxWidth:960, margin:"0 auto"}}>
        <h1 style={{fontFamily:"Georgia, serif", fontSize:48, margin:0, color:"#111827"}}>404</h1>
        <p style={{marginTop:12, color:"#374151"}}>页面不存在或已被移动。</p>
        <Link href="/" style={{display:"inline-block", marginTop:20, background:"#121722", color:"white", padding:"10px 16px", borderRadius:999}}>
          返回首页
        </Link>
      </div>
    </div>
  );
}
