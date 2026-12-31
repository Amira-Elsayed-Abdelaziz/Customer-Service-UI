import Chat from "./layout/Chat"
import ChatsSidebar from "./layout/ChatsSidebar"
import MainSidebar from "./layout/MainSidebar"
import InfoSidebar from "./layout/InfoSidebar"
export default function Layout()
{
   return (
   <div className="flex flex-column justify-between">
   <MainSidebar/>
   <ChatsSidebar/>
   <Chat/>
   <InfoSidebar/>
   </div>
   )

}