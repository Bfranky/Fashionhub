"use client";
import { useState, useEffect } from "react";
import { addDesign, getDesignsByDesigner, Design } from "@/lib/db";
import { useAuth } from "@/context/AuthContext";
import {
  Home,
  Upload,
  Package,
  Layers,
  MessageSquare,
  Ruler,
  Bell,
  Search,
} from "lucide-react";
import { motion } from "framer-motion";

type Request = { id: string; name: string; date: string; status: string };
type Chat = { id: string; name: string; message: string };

export default function DesignerDashboard() {
  const { user } = useAuth();
  const [title, setTitle] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [image, setImage] = useState("");
  const [designs, setDesigns] = useState<Design[]>([]);
  const [isUploadModal, setIsUploadModal] = useState(false);
  const [selectedTab, setSelectedTab] = useState<
    "home" | "designs" | "orders" | "materials" | "messages" | "measurements"
  >("home");

  const [requests, setRequests] = useState<Request[]>([
    { id: "r1", name: "Elena", date: "2024-07-28", status: "Pending" },
    { id: "r2", name: "Marcus T.", date: "2024-07-27", status: "Pending" },
  ]);

  const [chats, setChats] = useState<Chat[]>([
    { id: "c1", name: "Sophia R.", message: "Sleeve length for custom order" },
    { id: "c2", name: "David K.", message: "Fabric choice confirmation" },
  ]);

  // Load designs asynchronously
  useEffect(() => {
    if (!user) return;
    const fetchDesigns = async () => {
      const d = await getDesignsByDesigner(user.id);
      setDesigns(d);
    };
    fetchDesigns();
  }, [user]);

  if (!user) return <p className="text-center mt-20">Not logged in</p>;

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => setImage(reader.result as string);
    reader.readAsDataURL(file);
  };

  const handleUploadDesign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !price || !image || !user) return;
    const id = "d" + Math.random().toString(36).slice(2, 9);
    addDesign({ id, title, price, image, designerId: user.id });
    setDesigns((prev) => [...prev, { id, title, price, image, designerId: user.id }]);
    setTitle("");
    setPrice(0);
    setImage("");
    setIsUploadModal(false);
    setSelectedTab("designs");
  };

  const acceptRequest = (id: string) => {
    setRequests((prev) => prev.map((r) => (r.id === id ? { ...r, status: "Accepted" } : r)));
  };

  const tabs = [
    { title: "Home", tab: "home", icon: Home },
    { title: "Designs", tab: "designs", icon: Upload },
    { title: "Orders", tab: "orders", icon: Package },
    { title: "Materials", tab: "materials", icon: Layers },
    { title: "Messages", tab: "messages", icon: MessageSquare },
    { title: "Measurements", tab: "measurements", icon: Ruler },
  ];

  const renderContent = () => {
    switch (selectedTab) {
      case "home":
        return (
          <section>
            <h2 className="text-2xl font-bold mb-4">Welcome back, {user.name}!</h2>
            <p className="text-gray-600 mb-6">Here’s a quick overview of your dashboard.</p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
              <div className="border rounded-xl p-4 shadow bg-white">
                <h3 className="font-semibold">My Designs</h3>
                <p className="text-gray-500">{designs.length} uploaded designs</p>
              </div>
              <div className="border rounded-xl p-4 shadow bg-white">
                <h3 className="font-semibold">Pending Requests</h3>
                <p className="text-gray-500">{requests.filter(r => r.status === "Pending").length} pending</p>
              </div>
              <div className="border rounded-xl p-4 shadow bg-white">
                <h3 className="font-semibold">Chats</h3>
                <p className="text-gray-500">{chats.length} unread messages</p>
              </div>
            </div>
          </section>
        );
      case "designs":
        return (
          <section>
            <h2 className="font-semibold mb-4">My Designs</h2>
            {designs.length === 0 ? (
              <p className="text-gray-500">No designs uploaded yet.</p>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                {designs.map((design) => (
                  <div key={design.id} className="border rounded-xl shadow-sm bg-white overflow-hidden">
                    {design.image ? (
                      <img src={design.image} alt={design.title} className="w-full h-40 object-cover" />
                    ) : (
                      <div className="w-full h-40 bg-gray-200 flex items-center justify-center">No Image</div>
                    )}
                    <div className="p-3">
                      <h3 className="font-medium">{design.title}</h3>
                      <p className="text-xs text-gray-600">${design.price.toFixed(2)}</p>
                      <button className="mt-2 text-sm text-green-600 hover:underline">View Details</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
            <button className="mt-4 text-sm text-green-600 hover:underline">View All Designs →</button>
          </section>
        );
      default:
        return <p>Select a tab to see content</p>;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <aside className="w-64 bg-white border-r px-6 py-8 flex flex-col">
        <nav className="space-y-4 text-gray-700">
          {tabs.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.tab}
                onClick={() => setSelectedTab(item.tab as any)}
                className={`flex items-center gap-2 w-full text-left px-2 py-1 rounded ${
                  selectedTab === item.tab ? "text-green-600 font-medium bg-green-50" : "hover:text-green-600"
                }`}
              >
                <Icon size={18} />
                {item.title}
              </button>
            );
          })}
        </nav>
      </aside>

      <main className="flex-1 p-8">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center bg-gray-100 rounded px-3 py-2 w-1/3">
            <Search size={16} className="text-gray-400 mr-2" />
            <input type="text" placeholder="Search..." className="bg-transparent outline-none text-sm w-full" />
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 rounded-full bg-gray-100 hover:bg-gray-200"><Bell size={18} /></button>
            <button onClick={() => setIsUploadModal(true)} className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded shadow">Upload New Design</button>
          </div>
        </div>

        {renderContent()}

        {isUploadModal && (
          <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
            <form onSubmit={handleUploadDesign} className="bg-white p-6 rounded shadow-lg w-96 space-y-4">
              <h3 className="font-semibold text-lg">Upload New Design</h3>
              <input type="text" placeholder="Design Title" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full border rounded p-2" required />
              <input type="number" placeholder="Price" value={price} onChange={(e) => setPrice(Number(e.target.value))} className="w-full border rounded p-2" required />
              <input type="file" accept="image/*" onChange={handleImageUpload} className="w-full border rounded p-2" required />
              {image && <img src={image} alt="Preview" className="w-32 h-32 object-cover rounded" />}
              <div className="flex justify-end gap-2">
                <button type="button" onClick={() => setIsUploadModal(false)} className="px-3 py-1 border rounded">Cancel</button>
                <button type="submit" className="px-3 py-1 bg-green-600 text-white rounded">Upload</button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
