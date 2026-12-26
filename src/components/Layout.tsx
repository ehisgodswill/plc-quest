import {Link,NavLink,Outlet} from 'react-router-dom';
export default function Layout(){
  return <><header><span aria-hidden style={{fontSize:30}}>🤖</span><strong>PLC Quest</strong>
    <NavLink to="/">Home</NavLink><NavLink to="/path">Learning path</NavLink>
    <Link className="btn" to="/account">Guest</Link></header><Outlet/></>;
}
