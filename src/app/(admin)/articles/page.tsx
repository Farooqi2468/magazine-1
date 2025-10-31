import Sidebar from "../dashboard/sideBar";
import Header from "../dashboard/header";
// import DashboardBody from "../dashboard/main-body";
import ArticlesBody from "./main-body";
import "./styles.css";


export default function Article() {
    return (
        <>
            <div style={{"display":"flex"}}>
                <Sidebar />
                <div style={{width:"100%"}}>
                    <Header />
                    <ArticlesBody />
                </div>
            </div>
        </>
    )
}