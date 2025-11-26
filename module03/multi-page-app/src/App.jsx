import Navbar from "./Components/Navbar"; 
import { Outlet } from "react-router-dom"; 
export default function App() { 
return ( 
<> 
<Navbar /> 
<div style={{ padding: 20 }}> 
<Outlet /> 
</div> 
</> 
); 
} 