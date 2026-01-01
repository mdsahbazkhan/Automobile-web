import React, { useState, useEffect } from "react";
import {
  Lock,
  User,
  Plus,
  Edit,
  Trash2,
  Save,
  X,
  Image as ImageIcon,
  Play,
} from "lucide-react";
import { uploadToCloudinary, uploadVideoToCloudinary } from "../utils/cloudinary";
import ApiService from "../services/api";

interface Service {
  _id: string;
  name: string;
  description: string;
  priceRange: string;
  duration: string;
  includes?: string[];
}

interface GalleryImage {
  _id: string;
  url: string;
  title: string;
  category: string;
}

const ServicesManager: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [services, setServices] = useState<Service[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newService, setNewService] = useState({
    name: "",
    description: "",
    priceRange: "",
    duration: "",
    includes: "",
  });

  useEffect(() => {
    loadServices();
  }, []);

  const loadServices = async () => {
    try {
      const data = await ApiService.getServices();
      setServices(data);
    } catch (error) {
      console.error("Error loading services:", error);
    }
  };

  const addService = async () => {
    if (newService.name) {
      try {
        const serviceData = {
          ...newService,
          includes: newService.includes ? newService.includes.split(',').map(item => item.trim()) : []
        };
        await ApiService.createService(serviceData);
        setNewService({
          name: "",
          description: "",
          priceRange: "",
          duration: "",
          includes: "",
        });
        loadServices();
      } catch (error) {
        console.error("Error adding service:", error);
      }
    }
  };

  const deleteService = async (id: string) => {
    try {
      await ApiService.deleteService(id);
      loadServices();
    } catch (error) {
      console.error("Error deleting service:", error);
    }
  };

  const updateService = async (id: string, updated: Service) => {
    try {
      await ApiService.updateService(id, updated);
      setEditingId(null);
      loadServices();
    } catch (error) {
      console.error("Error updating service:", error);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Services</h2>
        <button
          onClick={onBack}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Back
        </button>
      </div>

      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <h3 className="font-bold mb-4">Add New Service</h3>
        <div className="grid md:grid-cols-2 gap-4">
          <input
            placeholder="Service Name"
            value={newService.name}
            onChange={(e) =>
              setNewService({ ...newService, name: e.target.value })
            }
            className="border p-2 rounded"
          />
          <input
            placeholder="Price Range"
            value={newService.priceRange}
            onChange={(e) =>
              setNewService({ ...newService, priceRange: e.target.value })
            }
            className="border p-2 rounded"
          />
          <input
            placeholder="Duration"
            value={newService.duration}
            onChange={(e) =>
              setNewService({ ...newService, duration: e.target.value })
            }
            className="border p-2 rounded"
          />
          <button
            onClick={addService}
            className="bg-primary text-white p-2 rounded flex items-center gap-2"
          >
            <Plus size={16} /> Add Service
          </button>
        </div>
        <textarea
          placeholder="Description"
          value={newService.description}
          onChange={(e) =>
            setNewService({ ...newService, description: e.target.value })
          }
          className="border p-2 rounded w-full mt-4"
        />
        <textarea
          placeholder="Includes (comma separated)"
          value={newService.includes}
          onChange={(e) =>
            setNewService({ ...newService, includes: e.target.value })
          }
          className="border p-2 rounded w-full mt-4"
        />
      </div>

      <div className="space-y-4">
        {services.map((service) => (
          <div key={service._id} className="bg-white p-4 rounded-lg shadow">
            {editingId === service._id ? (
              <EditServiceForm
                service={service}
                onSave={(updated) => updateService(service._id, updated)}
                onCancel={() => setEditingId(null)}
              />
            ) : (
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold">{service.name}</h3>
                  <p className="text-gray-600">{service.description}</p>
                  <p className="text-sm">
                    Price: {service.priceRange} | Duration: {service.duration}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => setEditingId(service._id)}
                    className="text-blue-600"
                  >
                    <Edit size={16} />
                  </button>
                  <button
                    onClick={() => deleteService(service._id)}
                    className="text-red-600"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const EditServiceForm: React.FC<{
  service: Service;
  onSave: (service: Service) => void;
  onCancel: () => void;
}> = ({ service, onSave, onCancel }) => {
  const [edited, setEdited] = useState({
    ...service,
    includes: Array.isArray(service.includes) ? service.includes.join(', ') : ''
  });

  const handleSave = () => {
    const serviceData = {
      ...edited,
      includes: edited.includes ? edited.includes.split(',').map(item => item.trim()) : []
    };
    onSave(serviceData);
  };

  return (
    <div className="space-y-4">
      <input
        value={edited.name}
        onChange={(e) => setEdited({ ...edited, name: e.target.value })}
        className="border p-2 rounded w-full"
      />
      <textarea
        value={edited.description}
        onChange={(e) => setEdited({ ...edited, description: e.target.value })}
        className="border p-2 rounded w-full"
      />
      <div className="grid md:grid-cols-2 gap-4">
        <input
          value={edited.priceRange}
          onChange={(e) => setEdited({ ...edited, priceRange: e.target.value })}
          className="border p-2 rounded"
        />
        <input
          value={edited.duration}
          onChange={(e) => setEdited({ ...edited, duration: e.target.value })}
          className="border p-2 rounded"
        />
      </div>
      <textarea
        placeholder="Includes (comma separated)"
        value={edited.includes}
        onChange={(e) => setEdited({ ...edited, includes: e.target.value })}
        className="border p-2 rounded w-full"
      />
      <div className="flex gap-2">
        <button
          onClick={handleSave}
          className="bg-green-600 text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <Save size={16} /> Save
        </button>
        <button
          onClick={onCancel}
          className="bg-gray-500 text-white px-4 py-2 rounded flex items-center gap-2"
        >
          <X size={16} /> Cancel
        </button>
      </div>
    </div>
  );
};

const TeamManager: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [team, setTeam] = useState<any[]>([]);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newMember, setNewMember] = useState({
    name: "",
    role: "",
    experience: "",
    specialization: "",
    image: "",
  });
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    loadTeam();
  }, []);

  const loadTeam = async () => {
    try {
      const data = await ApiService.getTeam();
      setTeam(data);
    } catch (error) {
      console.error("Error loading team:", error);
    }
  };

  const addMember = async () => {
    if (newMember.name) {
      try {
        await ApiService.createTeamMember(newMember);
        setNewMember({
          name: "",
          role: "",
          experience: "",
          specialization: "",
          image: "",
        });
        loadTeam();
      } catch (error) {
        console.error("Error adding member:", error);
      }
    }
  };

  const deleteMember = async (id: string) => {
    try {
      await ApiService.deleteTeamMember(id);
      loadTeam();
    } catch (error) {
      console.error("Error deleting member:", error);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const imageUrl = await uploadToCloudinary(file);
      setNewMember({ ...newMember, image: imageUrl });
    } catch (error) {
      alert("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Team</h2>
        <button
          onClick={onBack}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Back
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h3 className="font-bold mb-4">Add Team Member</h3>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <input
            placeholder="Name"
            value={newMember.name}
            onChange={(e) =>
              setNewMember({ ...newMember, name: e.target.value })
            }
            className="border p-2 rounded"
          />
          <input
            placeholder="Role"
            value={newMember.role}
            onChange={(e) =>
              setNewMember({ ...newMember, role: e.target.value })
            }
            className="border p-2 rounded"
          />
          <input
            placeholder="Experience"
            value={newMember.experience}
            onChange={(e) =>
              setNewMember({ ...newMember, experience: e.target.value })
            }
            className="border p-2 rounded"
          />
          <input
            placeholder="Specialization"
            value={newMember.specialization}
            onChange={(e) =>
              setNewMember({ ...newMember, specialization: e.target.value })
            }
            className="border p-2 rounded"
          />
        </div>
        <div className="mb-4">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            disabled={uploading}
            className="border p-2 rounded"
          />
          {uploading && (
            <span className="text-blue-600 ml-2">Uploading...</span>
          )}
        </div>
        <button
          onClick={addMember}
          className="bg-primary text-white px-4 py-2 rounded"
        >
          Add Member
        </button>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {team.map((member) => (
          <div key={member._id} className="bg-white p-4 rounded-lg shadow">
            {member.image && (
              <img
                src={member.image}
                alt={member.name}
                className="w-20 h-20 rounded-full mb-4"
              />
            )}
            <h3 className="font-bold">{member.name}</h3>
            <p className="text-gray-600">{member.role}</p>
            <p className="text-sm">Experience: {member.experience}</p>
            <p className="text-sm">Specialization: {member.specialization}</p>
            <button
              onClick={() => deleteMember(member._id)}
              className="text-red-600 hover:text-red-800 mt-2"
            >
              <Trash2 size={16} /> Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const FAQManager: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [faqs, setFaqs] = useState<any[]>([]);
  const [newFAQ, setNewFAQ] = useState({ question: "", answer: "" });

  useEffect(() => {
    loadFAQs();
  }, []);

  const loadFAQs = async () => {
    try {
      const data = await ApiService.getFAQ();
      setFaqs(data);
    } catch (error) {
      console.error("Error loading FAQs:", error);
    }
  };

  const addFAQ = async () => {
    if (newFAQ.question && newFAQ.answer) {
      try {
        await ApiService.createFAQ(newFAQ);
        setNewFAQ({ question: "", answer: "" });
        loadFAQs();
      } catch (error) {
        console.error("Error adding FAQ:", error);
      }
    }
  };

  const deleteFAQ = async (id: string) => {
    try {
      await ApiService.deleteFAQ(id);
      loadFAQs();
    } catch (error) {
      console.error("Error deleting FAQ:", error);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage FAQ</h2>
        <button
          onClick={onBack}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Back
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h3 className="font-bold mb-4">Add New FAQ</h3>
        <div className="space-y-4">
          <input
            placeholder="Question"
            value={newFAQ.question}
            onChange={(e) => setNewFAQ({ ...newFAQ, question: e.target.value })}
            className="border p-2 rounded w-full"
          />
          <textarea
            placeholder="Answer"
            value={newFAQ.answer}
            onChange={(e) => setNewFAQ({ ...newFAQ, answer: e.target.value })}
            className="border p-2 rounded w-full h-24"
          />
          <button
            onClick={addFAQ}
            className="bg-primary text-white px-4 py-2 rounded"
          >
            Add FAQ
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {faqs.map((faq) => (
          <div key={faq._id} className="bg-white p-4 rounded-lg shadow">
            <h3 className="font-bold mb-2">{faq.question}</h3>
            <p className="text-gray-600 mb-2">{faq.answer}</p>
            <button
              onClick={() => deleteFAQ(faq._id)}
              className="text-red-600 hover:text-red-800"
            >
              <Trash2 size={16} /> Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const ContactManager: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [contact, setContact] = useState({
    phone: "",
    email: "",
    address: "",
    hours: "",
  });

  useEffect(() => {
    loadContact();
  }, []);

  const loadContact = async () => {
    try {
      const data = await ApiService.getContact();
      setContact(data);
    } catch (error) {
      console.error("Error loading contact:", error);
    }
  };

  const updateContact = async () => {
    try {
      await ApiService.updateContact(contact);
      alert("Contact info updated successfully!");
    } catch (error) {
      console.error("Error updating contact:", error);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Contact Info</h2>
        <button
          onClick={onBack}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Back
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow">
        <h3 className="font-bold mb-4">Update Contact Information</h3>
        <div className="space-y-4">
          <input
            placeholder="Phone Number"
            value={contact.phone}
            onChange={(e) => setContact({ ...contact, phone: e.target.value })}
            className="border p-2 rounded w-full"
          />
          <input
            placeholder="Email Address"
            value={contact.email}
            onChange={(e) => setContact({ ...contact, email: e.target.value })}
            className="border p-2 rounded w-full"
          />
          <textarea
            placeholder="Address"
            value={contact.address}
            onChange={(e) =>
              setContact({ ...contact, address: e.target.value })
            }
            className="border p-2 rounded w-full h-20"
          />
          <input
            placeholder="Working Hours"
            value={contact.hours}
            onChange={(e) => setContact({ ...contact, hours: e.target.value })}
            className="border p-2 rounded w-full"
          />
          <button
            onClick={updateContact}
            className="bg-primary text-white px-4 py-2 rounded"
          >
            Update Contact Info
          </button>
        </div>
      </div>
    </div>
  );
};
const GalleryManager: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [images, setImages] = useState<GalleryImage[]>([]);
  const [uploading, setUploading] = useState(false);
  const [newImage, setNewImage] = useState({ title: "", category: "workshop" });

  useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = async () => {
    try {
      const data = await ApiService.getGallery();
      setImages(data);
    } catch (error) {
      console.error("Error loading gallery:", error);
    }
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const imageUrl = await uploadToCloudinary(file);
      const newImageData = {
        url: imageUrl,
        title: newImage.title || "Untitled",
        category: newImage.category,
      };

      await ApiService.createGalleryImage(newImageData);
      setNewImage({ title: "", category: "workshop" });
      loadGallery();
    } catch (error) {
      alert("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const deleteImage = async (id: string) => {
    try {
      await ApiService.deleteGalleryImage(id);
      loadGallery();
    } catch (error) {
      console.error("Error deleting image:", error);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Gallery</h2>
        <button
          onClick={onBack}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Back
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h3 className="font-bold mb-4">Upload New Image</h3>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <input
            placeholder="Image Title"
            value={newImage.title}
            onChange={(e) =>
              setNewImage({ ...newImage, title: e.target.value })
            }
            className="border p-2 rounded"
          />
          <select
            value={newImage.category}
            onChange={(e) =>
              setNewImage({ ...newImage, category: e.target.value })
            }
            className="border p-2 rounded"
          >
            <option value="workshop">Workshop</option>
            <option value="work">Work Process</option>
            <option value="before-after">Before & After</option>
            <option value="team">Team</option>
            <option value="customers">Customers</option>
          </select>
        </div>
        <div className="flex items-center gap-4">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            disabled={uploading}
            className="border p-2 rounded flex-1"
          />
          {uploading && <span className="text-blue-600">Uploading...</span>}
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {images.map((image) => (
          <div
            key={image._id}
            className="bg-white rounded-lg shadow overflow-hidden"
          >
            <img
              src={image.url}
              alt={image.title}
              className="w-full h-48 object-cover"
            />
            <div className="p-4">
              <h3 className="font-bold">{image.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{image.category}</p>
              <button
                onClick={() => deleteImage(image._id)}
                className="text-red-600 hover:text-red-800 flex items-center gap-1"
              >
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const VideoManager: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [videos, setVideos] = useState<any[]>([]);
  const [uploading, setUploading] = useState(false);
  const [newVideo, setNewVideo] = useState({ title: "", category: "service" });

  useEffect(() => {
    loadVideos();
  }, []);

  const loadVideos = async () => {
    try {
      const data = await ApiService.getVideos();
      setVideos(data);
    } catch (error) {
      console.error("Error loading videos:", error);
    }
  };

  const handleVideoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    try {
      const videoUrl = await uploadVideoToCloudinary(file);
      const newVideoData = {
        url: videoUrl,
        title: newVideo.title || "Untitled",
        category: newVideo.category,
      };

      await ApiService.createVideo(newVideoData);
      setNewVideo({ title: "", category: "service" });
      loadVideos();
    } catch (error) {
      alert("Upload failed. Please try again.");
    } finally {
      setUploading(false);
    }
  };

  const deleteVideo = async (id: string) => {
    try {
      await ApiService.deleteVideo(id);
      loadVideos();
    } catch (error) {
      console.error("Error deleting video:", error);
    }
  };

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">Manage Videos</h2>
        <button
          onClick={onBack}
          className="bg-gray-500 text-white px-4 py-2 rounded"
        >
          Back
        </button>
      </div>

      <div className="bg-white p-6 rounded-lg shadow mb-6">
        <h3 className="font-bold mb-4">Upload New Video</h3>
        <div className="grid md:grid-cols-2 gap-4 mb-4">
          <input
            placeholder="Video Title"
            value={newVideo.title}
            onChange={(e) =>
              setNewVideo({ ...newVideo, title: e.target.value })
            }
            className="border p-2 rounded"
          />
          <select
            value={newVideo.category}
            onChange={(e) =>
              setNewVideo({ ...newVideo, category: e.target.value })
            }
            className="border p-2 rounded"
          >
            <option value="service">Service Process</option>
            <option value="repair">Repair Work</option>
            <option value="testimonial">Customer Testimonial</option>
            <option value="workshop">Workshop Tour</option>
          </select>
        </div>
        <div className="flex items-center gap-4">
          <input
            type="file"
            accept="video/*"
            onChange={handleVideoUpload}
            disabled={uploading}
            className="border p-2 rounded flex-1"
          />
          {uploading && <span className="text-blue-600">Uploading...</span>}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {videos.map((video) => (
          <div
            key={video._id}
            className="bg-white rounded-lg shadow overflow-hidden"
          >
            <video 
              src={video.url} 
              className="w-full h-48 object-cover"
              controls
            />
            <div className="p-4">
              <h3 className="font-bold">{video.title}</h3>
              <p className="text-sm text-gray-600 mb-2">{video.category}</p>
              <button
                onClick={() => deleteVideo(video._id)}
                className="text-red-600 hover:text-red-800 flex items-center gap-1"
              >
                <Trash2 size={16} /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AdminDashboard: React.FC = () => {
  const [currentView, setCurrentView] = useState("dashboard");

  const handleLogout = () => {
    localStorage.removeItem("adminAuth");
    window.location.reload();
  };

  if (currentView === "services") {
    return <ServicesManager onBack={() => setCurrentView("dashboard")} />;
  }

  if (currentView === "gallery") {
    return <GalleryManager onBack={() => setCurrentView("dashboard")} />;
  }

  if (currentView === "team") {
    return <TeamManager onBack={() => setCurrentView("dashboard")} />;
  }

  if (currentView === "faq") {
    return <FAQManager onBack={() => setCurrentView("dashboard")} />;
  }

  if (currentView === "contact") {
    return <ContactManager onBack={() => setCurrentView("dashboard")} />;
  }

  if (currentView === "videos") {
    return <VideoManager onBack={() => setCurrentView("dashboard")} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="bg-white shadow-lg border-b border-blue-200">
        <div className="container mx-auto px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-full flex items-center justify-center">
              <Lock className="text-white" size={20} />
            </div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent">
              AutoCare Admin
            </h1>
          </div>
          <button
            onClick={handleLogout}
            className="bg-gradient-to-r from-red-500 to-red-600 text-white px-6 py-2 rounded-full hover:from-red-600 hover:to-red-700 transition-all shadow-lg"
          >
            Logout
          </button>
        </div>
      </div>

      <div className="container mx-auto px-6 py-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all border border-blue-100 hover:border-blue-200">
            <div className="w-16 h-16 bg-gradient-to-r from-primary to-blue-600 rounded-2xl flex items-center justify-center mb-6">
              <Plus className="text-white" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              Manage Services
            </h3>
            <p className="text-gray-600 mb-6">
              Add, edit, or remove services and pricing
            </p>
            <button
              onClick={() => setCurrentView("services")}
              className="w-full bg-gradient-to-r from-primary to-blue-600 text-white px-6 py-3 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg"
            >
              Manage Services
            </button>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all border border-blue-100 hover:border-blue-200">
            <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl flex items-center justify-center mb-6">
              <User className="text-white" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              Team Management
            </h3>
            <p className="text-gray-600 mb-6">
              Update team member profiles and information
            </p>
            <button
              onClick={() => setCurrentView("team")}
              className="w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-xl hover:from-green-600 hover:to-emerald-700 transition-all shadow-lg"
            >
              Manage Team
            </button>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all border border-blue-100 hover:border-blue-200">
            <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-violet-600 rounded-2xl flex items-center justify-center mb-6">
              <ImageIcon className="text-white" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">Gallery</h3>
            <p className="text-gray-600 mb-6">
              Upload and manage workshop images
            </p>
            <button
              onClick={() => setCurrentView("gallery")}
              className="w-full bg-gradient-to-r from-purple-500 to-violet-600 text-white px-6 py-3 rounded-xl hover:from-purple-600 hover:to-violet-700 transition-all shadow-lg"
            >
              Manage Gallery
            </button>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all border border-blue-100 hover:border-blue-200">
            <div className="w-16 h-16 bg-gradient-to-r from-red-500 to-pink-600 rounded-2xl flex items-center justify-center mb-6">
              <Play className="text-white" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">Videos</h3>
            <p className="text-gray-600 mb-6">
              Upload and manage service videos
            </p>
            <button
              onClick={() => setCurrentView("videos")}
              className="w-full bg-gradient-to-r from-red-500 to-pink-600 text-white px-6 py-3 rounded-xl hover:from-red-600 hover:to-pink-700 transition-all shadow-lg"
            >
              Manage Videos
            </button>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all border border-blue-100 hover:border-blue-200">
            <div className="w-16 h-16 bg-gradient-to-r from-orange-500 to-amber-600 rounded-2xl flex items-center justify-center mb-6">
              <Edit className="text-white" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              Contact Info
            </h3>
            <p className="text-gray-600 mb-6">
              Update contact details and working hours
            </p>
            <button
              onClick={() => setCurrentView("contact")}
              className="w-full bg-gradient-to-r from-orange-500 to-amber-600 text-white px-6 py-3 rounded-xl hover:from-orange-600 hover:to-amber-700 transition-all shadow-lg"
            >
              Update Contact
            </button>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all border border-blue-100 hover:border-blue-200">
            <div className="w-16 h-16 bg-gradient-to-r from-teal-500 to-cyan-600 rounded-2xl flex items-center justify-center mb-6">
              <Edit className="text-white" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              FAQ Management
            </h3>
            <p className="text-gray-600 mb-6">
              Add or edit frequently asked questions
            </p>
            <button
              onClick={() => setCurrentView("faq")}
              className="w-full bg-gradient-to-r from-teal-500 to-cyan-600 text-white px-6 py-3 rounded-xl hover:from-teal-600 hover:to-cyan-700 transition-all shadow-lg"
            >
              Manage FAQ
            </button>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl hover:shadow-2xl transition-all border border-blue-100 hover:border-blue-200">
            <div className="w-16 h-16 bg-gradient-to-r from-pink-500 to-rose-600 rounded-2xl flex items-center justify-center mb-6">
              <Edit className="text-white" size={24} />
            </div>
            <h3 className="text-xl font-bold mb-4 text-gray-800">
              Brand Logos
            </h3>
            <p className="text-gray-600 mb-6">
              Upload and manage car brand logos
            </p>
            <button className="w-full bg-gradient-to-r from-pink-500 to-rose-600 text-white px-6 py-3 rounded-xl hover:from-pink-600 hover:to-rose-700 transition-all shadow-lg">
              Manage Brands
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

const AdminLogin: React.FC = () => {
  const [credentials, setCredentials] = useState({
    username: "",
    password: "",
  });
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("adminAuth") === "true") {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      credentials.username === "admin" &&
      credentials.password === "autocare2024"
    ) {
      setIsLoggedIn(true);
      localStorage.setItem("adminAuth", "true");
    } else {
      alert("Invalid credentials");
    }
  };

  if (isLoggedIn) {
    return <AdminDashboard />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 flex items-center justify-center p-4">
      <div className="bg-white/80 backdrop-blur-lg p-10 rounded-3xl shadow-2xl w-full max-w-md border border-white/20">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-gradient-to-r from-primary to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <Lock className="text-white" size={32} />
          </div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-primary to-blue-600 bg-clip-text text-transparent mb-2">
            Admin Login
          </h1>
          <p className="text-gray-600">AutoCare Ranchi Admin Panel</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-3">
              Username
            </label>
            <div className="relative">
              <User className="absolute left-4 top-4 text-gray-400" size={20} />
              <input
                type="text"
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-blue-100 transition-all"
                value={credentials.username}
                onChange={(e) =>
                  setCredentials({ ...credentials, username: e.target.value })
                }
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-3">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-4 text-gray-400" size={20} />
              <input
                type="password"
                className="w-full pl-12 pr-4 py-4 border-2 border-gray-200 rounded-2xl focus:outline-none focus:border-primary focus:ring-4 focus:ring-blue-100 transition-all"
                value={credentials.password}
                onChange={(e) =>
                  setCredentials({ ...credentials, password: e.target.value })
                }
                required
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-primary to-blue-600 text-white py-4 px-6 rounded-2xl hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 font-semibold"
          >
            Login to Dashboard
          </button>
        </form>

        <div className="mt-6 text-xs text-gray-500 text-center bg-gray-50 p-3 rounded-xl">
          Demo credentials: admin / autocare2024
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;
