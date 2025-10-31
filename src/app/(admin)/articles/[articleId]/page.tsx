import Sidebar from "@/app/(admin)/dashboard/sideBar";
import Header from "@/app/(admin)/dashboard/header";
// import DashboardBody from "../dashboard/main-body";
import "./styles.css";


export default async function Article({params} :
    {
        params: Promise< {articleId: string} >;
    }
){
    const {articleId} = await params;
    return (
        <>
            <div style={{"display":"flex"}}>
                <Sidebar />
                <div style={{width:"100%"}}>
                    <Header />
                    <h1>this is article {articleId} </h1>
                </div>
            </div>
        </>

    )
}