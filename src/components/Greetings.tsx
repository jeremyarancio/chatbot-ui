import { useUser } from "@/hooks/user";

const Greetings = () => {
  const { user } = useUser();
  return (
    <div className="m-3">
      <h1 className="text-5xl font-lora">
        Welcome back {user ? user.name : ""}
      </h1>
    </div>
  );
};

export default Greetings;
