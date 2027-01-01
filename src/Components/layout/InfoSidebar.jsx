export default function InfoSidebar() {
  return (
    <div className="col-span-3  p-4 ">
      <div>
        <div class="chat chat-start flex items-center">
          <div class="chat-image avatar">
            <div class="w-10 rounded-full">
              <img
                alt="Tailwind CSS chat bubble component"
                src="https://img.daisyui.com/images/profile/demo/kenobee@192.webp"
              />
            </div>
          </div>
          <div>Olivia Rhye</div>
        </div>
      </div>
      <div className="grid grid-cols-2 ">
        <div className="flex flex-col  gap-5">
            <div>Channel</div>
            <div>ID</div>
            <div>Phone num..</div>
            <div>Address</div>
        </div>
        <div className="flex flex-col  gap-5">
            <div>WhatsAppB2B</div>
            <div>2023113142356</div>
            <div>+6267976229012</div>
            <div>5467 Richmond View Suite 511, Sunrise, 
Kentucky, 43546-6636</div>
 
        </div>
       

      </div>
    </div>
  );
}
