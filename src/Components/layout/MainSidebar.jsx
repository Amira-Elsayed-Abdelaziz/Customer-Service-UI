export default function MainSidebar() {
  return (
    <div class="drawer drawer-open">
      <input id="my-drawer-3" type="checkbox" class="drawer-toggle" />

      <div class="drawer-side">
        <label
          for="my-drawer-3"
          aria-label="close sidebar"
          class="drawer-overlay"
        ></label>
        <ul class="menu bg-base-200 min-h-full w-70 p-4">
          <label class="input">
            <svg
              class="h-[1em] opacity-50"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <g
                stroke-linejoin="round"
                stroke-linecap="round"
                stroke-width="2.5"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="11" cy="11" r="8"></circle>
                <path d="m21 21-4.3-4.3"></path>
              </g>
            </svg>
            <input type="search" required placeholder="Search" />
          </label>
          <details class="collapse " name="my-accordion-det-1" open>
  <summary class="collapse-title font-semibold">INBOX</summary>
  <div class="collapse-content text-sm">
    <ul>
      <li>All</li>
      <li>Assigned to me</li>
      <li>Unassigned</li>

    </ul>
  </div>
</details>
          <details class="collapse " name="my-accordion-det-2" open>
  <summary class="collapse-title font-semibold">STATUS</summary>
  <div class="collapse-content text-sm">
    <ul>
      <li>All</li>
      <li>Agent</li>
      <li>Awaiting agent</li>
      <li>Paused</li>

    </ul>
  </div>
</details>
          <details class="collapse " name="my-accordion-det-3" open>
  <summary class="collapse-title font-semibold">CHANNEL</summary>
  <div class="collapse-content text-sm">
    <ul>
      <li>All</li>
      <li>SMS</li>
      <li>Whatsapp</li>
      <li>Instagram</li>
      <li>Web</li>

    </ul>
  </div>
</details>
          <details class="collapse " name="my-accordion-det-4" open>
  <summary class="collapse-title font-semibold">AGENTS</summary>
  <div class="collapse-content text-sm">
    <ul>
      <li><div class="chat chat-start flex items-center">
  <div class="chat-image avatar">
    <div class="w-10 rounded-full">
      <img
        alt="Tailwind CSS chat bubble component"
        src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
      />
    </div>
  </div>
  <div>Olivia Rhye</div>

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
  <div>Olivia Rhye</div>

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
  <div>Olivia Rhye</div>

</div> </li>


    </ul>
  </div>
</details>

        </ul>
      </div>
    </div>
  );
}
