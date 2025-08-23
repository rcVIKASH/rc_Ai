import Navbar from "@/components/Navbar";
import Chat from "@/components/Chat";
import MessagesDisplay from "@/components/MessagesDisplay";

function HeroPage() {
  return (
    <div>
      <Navbar />
      <div className="flex-1 flex flex-col">
        <MessagesDisplay />
        <Chat />
      </div>
    </div>
  );
}

export default HeroPage;
