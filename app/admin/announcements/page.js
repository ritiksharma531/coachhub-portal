import { getAnnouncements } from "@/actions/announcement.actions";
import AnnouncementActions from "./AnnouncementActions";

export default async function AnnouncementsPage() {
  const announcements = await getAnnouncements();

  return (
    <div>
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Notice Board</h1>
          <p className="text-slate-500 font-medium mt-1">Post and manage notices for students</p>
        </div>
      </div>

      {/* Create + List */}
      <AnnouncementActions announcements={announcements} />
    </div>
  );
}
