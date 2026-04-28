"use client";

import { useEffect, useState } from "react";
import { fetchDoctors } from "@/services/api";

export default function DoctorsPage() {
  const [doctors, setDoctors] = useState([]);

  useEffect(() => {
    fetchDoctors()
      .then(setDoctors)
      .catch(console.error);
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Doctors</h1>

      {doctors.length === 0 ? (
        <p>No doctors found</p>
      ) : (
        <ul className="space-y-2">
          {doctors.map((doc: any) => (
            <li key={doc.id} className="p-4 border rounded">
              <p className="font-semibold">{doc.name}</p>
              <p>{doc.specialty}</p>
              <p>⭐ {doc.rating}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}