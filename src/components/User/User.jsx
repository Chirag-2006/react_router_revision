import { useParams } from "react-router-dom";

function User() {
  const { userId } = useParams();

  return (
    <div className="container mx-auto p-4 bg-gray-600 text-white text-4xl text-center">
      User : {userId}
    </div>
  );
}

export default User;
