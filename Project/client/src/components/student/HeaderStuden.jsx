import React from "react";
import { Link } from "react-router-dom";
import { IoHomeSharp,IoNotifications  } from "react-icons/io5";


export default function HeaderStuden() {
  const users = [
    {
      name: "James Washington",
      image:
        "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=50",
    },
    {
      name: "Richard Nelson",
      image:
        "https://images.unsplash.com/photo-1633332755192-727a05c4013d?q=80&w=50",
    },
    {
      name: "Donald Jackman",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=50&h=50&auto=format&fit=crop",
    },
  ];

  const [menuOpen, setMenuOpen] = React.useState(false); // mobile menu
  const [userOpen, setUserOpen] = React.useState(false); // user dropdown
  const [selectedUser, setSelectedUser] = React.useState(users[0]);

  const handleSelect = (user) => {
    setSelectedUser(user);
    setUserOpen(false);
  };

  const NavLinks = () => (
    <>
        <Link to="/sinh-vien-dashboard" className="text-white flex items-center gap-2 hover:!text-[#f5bfbf] font-bold">
        <IoHomeSharp/>
        Trang chủ
      </Link>
        <Link to="/about" className="text-white flex items-center gap-2 hover:!text-[#f5bfbf] font-bold">
        <IoNotifications />
        Tin tức
      </Link>
    </>
  );

  const UserDropdown = () => (
    <div className="flex flex-col w-64 text-sm relative">
      <button
        type="button"
        onClick={() => setUserOpen(!userOpen)}
        className="group flex items-center justify-between w-full text-left px-2 py-2 border rounded bg-white text-gray-700 border-gray-300 shadow-sm hover:bg-gray-50 focus:outline-none"
      >
        <div className="flex items-center gap-2">
          <img
            className="w-6 h-6 rounded-full"
            src={selectedUser.image}
            alt={selectedUser.name}
          />
          <span>{selectedUser.name}</span>
        </div>
        <svg
          width="11"
          height="17"
          viewBox="0 0 11 17"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M9.9 6L5.6 1 1.4 6M1.4 11l4.2 5 4.3-5"
            stroke="#6B7280"
            strokeOpacity="0.7"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {userOpen && (
        <ul className="absolute top-12 left-0 w-full bg-white border border-gray-300 rounded shadow-md mt-1 py-2 z-10">
          {users.map((user) => (
            <li
              key={user.name}
              className={`px-2 py-2 flex items-center gap-2 cursor-pointer ${
                user.name === selectedUser.name
                  ? "bg-indigo-500 text-white"
                  : "hover:bg-indigo-500 hover:text-white"
              }`}
              onClick={() => handleSelect(user)}
            >
              <img
                className="w-6 h-6 rounded-full"
                src={user.image}
                alt={user.name}
              />
              <span>{user.name}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );

  return (
    <header className="border-b border-gray-300 bg-[#c41313]">
        <div className="container mx-auto">
            <header className="px-6 md:px-16 lg:px-24 xl:px-32 py-3   shadow-sm">
            <nav className="flex items-center justify-between relative">
                {/* Logo */}
                <Link to="/sinh-vien-dashboard">
                <img
                    width={50}
                    src="https://cdn.haitrieu.com/wp-content/uploads/2022/03/Logo-DH-Kien-Truc-Da-Nang-DAU-1024x1024.png"
                    alt="Logo"
                />
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                <NavLinks />


                {/* User Dropdown */}
                <UserDropdown />
                </div>

                {/* Mobile Menu Button */}
                <button
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Menu"
                className="md:hidden"
                >
                <svg
                    width="21"
                    height="15"
                    viewBox="0 0 21 15"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <rect width="21" height="1.5" rx=".75" fill="#426287" />
                    <rect x="8" y="6" width="13" height="1.5" rx=".75" fill="#426287" />
                    <rect x="6" y="13" width="15" height="1.5" rx=".75" fill="#426287" />
                </svg>
                </button>

                {/* Mobile Menu */}
                {menuOpen && (
                <div className="absolute top-[60px] left-0 w-full bg-white shadow-md py-4 flex flex-col items-start gap-4 px-5 text-sm md:hidden z-50">
                    <NavLinks />
                    <UserDropdown />
                </div>
                )}
            </nav>
            </header>
        </div>
    </header>
  );
}
