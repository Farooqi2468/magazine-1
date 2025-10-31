// import { Navbar } from "@/components/navbar";
import SideBar from "./sideBar";
import Header from "./header";
import DashboardBody from "./main-body";
import "./styles.css";


export default function Dashboard(){
    return (
        <>
            <div style={{"display":"flex"}}>
                <SideBar />
                <div style={{width:"100%"}}>
                    <Header />
                    <DashboardBody />
                </div>
                
            </div>
        </>
    )
}