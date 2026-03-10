"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import IdeSubmissionLayout from "./IdeSubmissionLayout";

type StatusType = "pending" | "in_progress" | "done" | "rejected";

interface Narasi {
  id: number;
  title: string;
  description: string;
  status: StatusType;
  logo: string;
  username: string;
}

const statusMap: Record<
  StatusType,
  { label: string; bg: string; text: string }
> = {
  pending: {
    label: "Pending",
    bg: "bg-red-700",
    text: "text-white",
  },
  in_progress: {
    label: "In Progress",
    bg: "bg-orange-400",
    text: "text-white",
  },
  rejected: {
    label: "Rejected",
    bg: "bg-gray-800",
    text: "text-white",
  },
  done: {
    label: "Done",
    bg: "bg-green-600",
    text: "text-white",
  },
};

export default function UpdateNarasiPage() {
  const router = useRouter();

  const [narasiList] = useState<Narasi[]>([
    {
      id: 1,
      title: "Narasi Kita Untuk Dunia",
      description:
        "Dunia adalah hal terindah dimana kita bisa mencapai semua tujuan yang akan kita gapai",
      status: "pending",
      logo: "/logo.png",
      username: "irahrdnaa",
    },
    {
      id: 2,
      title: "Narasi Kita Untuk Dunia",
      description:
        "Dunia adalah hal terindah dimana kita bisa mencapai semua tujuan yang akan kita gapai",
      status: "in_progress",
      logo: "/logo.png",
      username: "irahrdnaa",
    },
    {
      id: 3,
      title: "Narasi Kita Untuk Dunia",
      description:
        "Dunia adalah hal terindah dimana kita bisa mencapai semua tujuan yang akan kita gapai",
      status: "rejected",
      logo: "/logo.png",
      username: "irahrdnaa",
    },
    {
      id: 4,
      title: "Narasi Kita Untuk Dunia",
      description:
        "Dunia adalah hal terindah dimana kita bisa mencapai semua tujuan yang akan kita gapai",
      status: "done",
      logo: "/logo.png",
      username: "irahrdnaa",
    },
  ]);

  const handleClick = (id: number) => {
    router.push(`/update_narasi/detail?id=${id}`);
  };

  return (
    <IdeSubmissionLayout activeTab="idea">
      <div className="px-6 py-8 space-y-6 max-w-4xl mx-auto">
        <h2 className="text-xl font-bold mb-4">Riwayat Narasi Kamu</h2>

        {narasiList.map((item) => {
          const statusStyle = statusMap[item.status];
          const isRejected = item.status === "rejected";

          return (
            <div
              key={item.id}
              onClick={() => handleClick(item.id)}
              className="pb-4 border-b border-gray-300 cursor-pointer"
            >
              <div className="flex items-start space-x-4">
                <img
                  src={item.logo}
                  alt="logo"
                  className="w-14 h-14 object-contain"
                />

                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <h3
                      className={`text-lg font-semibold ${
                        isRejected ? "text-gray-400" : "text-gray-900"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <span
                      className={`text-xs font-semibold px-2 py-1 rounded-full ${statusStyle.bg} ${statusStyle.text}`}
                    >
                      {statusStyle.label}
                    </span>
                  </div>

                  <p
                    className={`text-sm ${
                      isRejected ? "text-gray-400" : "text-gray-700"
                    }`}
                  >
                    {item.description}
                  </p>
                  <p
                    className={`text-xs mt-1 ${
                      isRejected ? "text-gray-300" : "text-gray-500"
                    }`}
                  >
                    {item.username}
                  </p>
                </div>
              </div>
            </div>
          );
        })}

        {narasiList.length === 0 && (
          <p className="text-center text-gray-500 py-10">
            Belum ada narasi yang dikirim.
          </p>
        )}
      </div>
    </IdeSubmissionLayout>
  );
}
