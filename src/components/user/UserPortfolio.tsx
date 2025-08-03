import React, { useState } from "react";
import ProfileDetails from "./ProfileDetails";
import EditProfileModal from "./EditProfileModal";

interface User {
  name: string;
  email: string;
  bio: string;
  skills: string[];
  age: number;
}

const UserPortfolio: React.FC = () => {
  const [user, setUser] = useState<User>({
    name: "Soorya T Ramakrishnan",
    email: "sooryaram.89@gmail.com",
    bio: "A passionate developer with experience in React, TypeScript, and modern web technologies. I love building user-friendly applications and solving complex problems.",
    skills: ["React", "TypeScript", "JavaScript", "Node.js", "Tailwind CSS"],
    age: 34,
  });

  const [isEditModalOpen, setIsEditModalOpen] = useState(false);

  const handleEdit = () => {
    setIsEditModalOpen(true);
  };

  const handleSave = (updatedUser: User) => {
    setUser(updatedUser);
  };

  const handleCloseModal = () => {
    setIsEditModalOpen(false);
  };

  return (
    <div className="space-y-8">
      <div className=" backdrop-blur-sm rounded-2xl  border border-white/20 ">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center"></div>
          <button
            onClick={handleEdit}
            className="px-6 py-3 bg-gradient-to-r from-blue-500 to-purple-500 text-white rounded-xl hover:from-blue-600 hover:to-purple-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 font-medium"
          >
            Edit Profile
          </button>
        </div>
        <ProfileDetails user={user} />
      </div>

      <EditProfileModal
        isOpen={isEditModalOpen}
        onClose={handleCloseModal}
        onSave={handleSave}
        user={user}
      />
    </div>
  );
};

export default UserPortfolio;
