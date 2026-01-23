"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import axios from "axios";

export default function EventForm() {
  const [title, setTitle] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [overview, setOverview] = useState("");
  const [venue, setVenue] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [mode, setMode] = useState("online");
  const [audience, setAudience] = useState("");
  const [organizer, setOrganizer] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [agenda, setAgenda] = useState<string[]>([]);
  const [image, setImage] = useState<File | null>(null);
  const [message, setMessage] = useState("");

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!image) {
      setMessage("Please select an image");
      return;
    }
    
    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("slug", slug);
      formData.append("description", description);
      formData.append("overview", overview);
      formData.append("venue", venue);
      formData.append("location", location);
      formData.append("date", date);
      formData.append("time", time);
      formData.append("mode", mode);
      formData.append("audience", audience);
      formData.append("organizer", organizer);
      formData.append("tags", JSON.stringify(tags));
      formData.append("agenda", JSON.stringify(agenda));
      formData.append("image", image);

      const res = await axios.post("/api/events", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });
      

      setMessage("Event created successfully!");
      console.log(res.data);
    } catch (err: any) {
      console.error(err);
      setMessage(
        err.response?.data?.message || "An error occurred while creating the event"
      );
    }
  };

  return (
    <div className="max-w-full bg-blue-50 border-4 border-blue-400 shadow">
    <form onSubmit={handleSubmit} className="space-y-4 max-w-xl mx-auto p-4 ">
      <div className="text-black font-serif " >
      <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} required 
      className="border p-2 w-full "/>
      <input type="text" placeholder="Slug" value={slug} onChange={(e) => setSlug(e.target.value)} required 
      className="border p-2 w-full"/>
      <textarea placeholder="Description" value={description} onChange={(e) => setDescription(e.target.value)} 
      
      required className="border p-2 w-full"/>
      <textarea placeholder="Overview" value={overview} onChange={(e) => setOverview(e.target.value)} 
      required className="border p-2 w-full"/>
      <input type="text" placeholder="Venue" value={venue} onChange={(e) => setVenue(e.target.value)} 
      required className="border p-2 w-full"/>
      <input type="text" placeholder="Location" value={location} onChange={(e) => setLocation(e.target.value)} 
      required className="border p-2 w-full"/>
      <input type="date" value={date} onChange={(e) => setDate(e.target.value)} required 
      className="border p-2 w-full"/>
      <input type="time" value={time} onChange={(e) => setTime(e.target.value)} required 
      className="border p-2 w-full"/>
      <select value={mode} onChange={(e) => setMode(e.target.value)} className="border p-2 w-full">
        <option value="online">Online</option>
        <option value="offline">Offline</option>
        <option value="hybrid">Hybrid</option>
      </select>
      <input type="text" placeholder="Audience" value={audience} onChange={(e) => setAudience(e.target.value)} 
      required className="border p-2 w-full"/>
      <input type="text" placeholder="Organizer" value={organizer} onChange={(e) => setOrganizer(e.target.value)} 
      required className="border p-2 w-full"/>
      <input type="text" placeholder="Tags (comma separated)" 
      onChange={(e) => setTags(e.target.value.split(",").map(t => t.trim()))} className="border p-2 w-full"/>
      <textarea placeholder="Agenda (one item per line)" 
      onChange={(e) => setAgenda(e.target.value.split("\n").map(a => a.trim()))} 
      className="border p-2 w-full"/>
      <input type="file" accept="image/*" onChange={handleFileChange} required />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2">Create Event</button>
      {message && <p className="mt-2 text-red-500">{message}</p>}
      </div>
    </form>

    </div>
  );
}
