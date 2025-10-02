import React, { useState } from "react";
import { FiSearch, FiX } from "react-icons/fi";

export default function ChatWithTicketForm() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  const forms = [
    { id: 1, emoji: "😢", label: "Complaint", category: "System tickets" },
    { id: 2, emoji: "😭", label: "Declined transfer by bank", category: "System tickets" },
    { id: 3, emoji: "🛑", label: "Request Unauthorised Account Activity Review", category: "System tickets" },
    { id: 4, emoji: "😢", label: "Account Deletion", category: "Customer tickets" },
    { id: 5, emoji: "⚖️", label: "Complaints", category: "Customer tickets" },
    { id: 6, emoji: "📈", label: "For Limit Upgrade Request", category: "Customer tickets" },
  ];

  const filtered = forms.filter((f) =>
    f.label.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="h-screen flex flex-col bg-gray-100">
      {/* Main Chat Area */}
      <div className="flex-1 overflow-y-auto p-6">
        {/* Example chat messages */}
        <div className="mb-4">
          <p className="bg-white inline-block px-4 py-2 rounded-lg shadow">
            Hello! How can I help you today?
          </p>
        </div>
        <div className="mb-4 text-right">
          <p className="bg-blue-500 text-white inline-block px-4 py-2 rounded-lg shadow">
            I want to delete my account.
          </p>
        </div>
      </div>

      {/* Chat Input Bar */}
      <div className="border-t bg-white px-4 py-3 flex items-center gap-3">
        <button className="text-gray-500 hover:text-black">➕</button>
        <button className="text-gray-500 hover:text-black">📎</button>
        <button className="text-gray-500 hover:text-black">📷</button>
        <button className="text-gray-500 hover:text-black">😊</button>

        {/* ⚡ Lightning Button (opens Ticket Form) */}
        <button
          className="text-yellow-500 hover:text-yellow-600"
          onClick={() => setShowForm(true)}
        >
          ⚡
        </button>

        <input
          type="text"
          placeholder="Reply..."
          className="flex-1 border rounded-lg px-3 py-2 text-sm outline-none focus:ring focus:ring-blue-200"
        />
        <button className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600">
          Send
        </button>
      </div>

      {/* Ticket Form Modal */}
      {showForm && (
        <div
          className="fixed inset-0 bg-black/40 flex items-center justify-center z-50"
          onClick={() => setShowForm(false)} // close on background click
        >
          <div
            className="bg-white rounded-lg shadow-lg w-full max-w-lg flex flex-col"
            onClick={(e) => e.stopPropagation()} // prevent close on modal click
          >
            {/* Header: Search + Close */}
            <div className="flex items-center px-4 py-3 border-b">
              <FiSearch className="text-gray-500 mr-2" />
              <input
                type="text"
                placeholder="Send a ticket form"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full outline-none text-sm"
                autoFocus
              />
              <button
                onClick={() => setShowForm(false)}
                className="ml-3 text-gray-400 hover:text-gray-600"
                aria-label="Close"
              >
                <FiX size={18} />
              </button>
            </div>

            {/* Scrollable list */}
            <div className="max-h-80 overflow-y-auto">
              {["System tickets", "Customer tickets"].map((category) => {
                const items = filtered.filter((f) => f.category === category);
                if (!items.length) return null;
                return (
                  <div key={category}>
                    <div className="px-4 py-2 text-xs font-semibold text-gray-500">
                      {category}
                    </div>
                    {items.map((f) => (
                      <button
                        key={f.id}
                        className="w-full flex items-center gap-3 px-4 py-3 hover:bg-gray-50 text-left"
                      >
                        <span className="text-lg">{f.emoji}</span>
                        <span className="text-sm">{f.label}</span>
                      </button>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
