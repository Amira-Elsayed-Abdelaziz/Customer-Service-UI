import { FaUserFriends } from "react-icons/fa";

export default function ChatsSidebar()
{
    return (

        <div class="drawer drawer-open">
  <input id="my-drawer-4" type="checkbox" class="drawer-toggle inline" />
  
  <div class="drawer-content">

    <nav class="navbar w-full bg-base-300">
      <label for="my-drawer-4" aria-label="open sidebar" class="btn btn-square btn-ghost drawer-button">

        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" stroke-linejoin="round" stroke-linecap="round" stroke-width="2" fill="none" stroke="currentColor" class="my-1.5 inline-block size-4"><path d="M4 4m0 2a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v12a2 2 0 0 1 -2 2h-12a2 2 0 0 1 -2 -2z"></path><path d="M9 4v16"></path><path d="M14 10l2 2l-2 2"></path></svg>
      </label>
      <div class="px-4">Agent Name</div>
    </nav>

    <div class="p-4">Page Content</div>
  </div>

  <div class="drawer-side is-drawer-close:overflow-visible ">
    <label for="my-drawer-4" aria-label="close sidebar" class="drawer-overlay"></label>
    <div class="flex min-h-full flex-col items-start bg-base-200 is-drawer-close:w-20 is-drawer-open:w-64 ">
    <ul className="ml-5">
      <li>


      <FaUserFriends className="w-10 h-10 mb-2"/>

  
 
        

</li>
      <li><div class="chat chat-start flex items-center">
  <div class="chat-image avatar">
    <div class="w-10 rounded-full">
      <img
        alt="Tailwind CSS chat bubble component"
        src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
      />
    </div>
  </div>
  <div class="is-drawer-close:hidden">Olivia Rhye</div>

</div> </li>
      <li><div class="chat chat-start flex items-center">
  <div class="chat-image avatar">
    <div class="w-10 rounded-full">
      <img
        alt="Tailwind CSS chat bubble component"
        src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
      />
    </div>
  </div>
  <div class="is-drawer-close:hidden">Olivia Rhye</div>

</div> </li>


    </ul>
    </div>
  </div>
</div>
    )
}