import {
  ArrowLeft,
  Calendar,
  Mail,
  MessageSquare,
  Trash,
  User,
} from "lucide-react";
import { Link, useNavigate, useParams } from "react-router-dom";
import {
  useDeleteContactMutation,
  useGetContactDetailsQuery,
} from "../../../store/services/contactsService";
import { SectionLoader } from "../../Common/Loader";
import { Phone } from "lucide-react";

const ContactDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { data: contact, isLoading, error } = useGetContactDetailsQuery(id);
  const [deleteContact, { isLoading: isDeleting }] = useDeleteContactMutation();

  const handleDelete = async () => {
    if (window.confirm("Are you sure you want to delete this contact?")) {
      try {
        await deleteContact(id).unwrap();
        navigate("/admin/contacts");
      } catch (err) {

        console.error("Failed to delete contact:", err);
      }
    }
  };

  if (isLoading) {
    return <SectionLoader text="Loading contact..." />;
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-16">
        <MessageSquare className="w-16 h-16 text-gray-300 mb-4" />
        <h2 className="text-3xl font-black text-gray-800 mb-4">
          Contact Not Found
        </h2>
        <Link
          to="/admin/contacts"
          className="text-primary-600 font-bold hover:underline flex items-center gap-2">
          <ArrowLeft size={18} /> Back to Contacts
        </Link>
      </div>
    );
  }

  if (!contact) return null;

  return (
    <div className="max-w-full min-h-screen mx-auto bg-white">
      {/* Navigation & Header */}
      <div className="mb-8">
        <Link
          to="/admin/contacts"
          className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-[0.2em] text-primary-600 hover:text-primary-700 transition-colors mb-6">
          <ArrowLeft size={14} /> Back to Contacts
        </Link>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-6">
          <div className="space-y-2">
            <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tighter leading-none">
              {contact.name}
            </h1>
            <div className="flex items-center gap-3 text-gray-600">
              <MessageSquare className="w-5 h-5" />
              <span className="text-sm font-bold">Contact Inquiry</span>
            </div>
          </div>

          {/* Delete Button */}
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="flex items-center gap-2 px-4 py-2.5 bg-red-500 text-white rounded-xl font-semibold hover:bg-red-600  transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
            <Trash size={16} />
            {isDeleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </div>

      <div className="space-y-6">
        {/* Contact Info Cards */}
        <div className="grid md:grid-cols-2 gap-4">
          <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-gray-50 group hover:border-primary-600/30 transition-all">
            <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-blue-500 group-hover:bg-primary-600 group-hover:text-white transition-all">
              <User className="w-5 h-5" />
            </div>
            <div>
              <p className="text-gray-400 text-[9px] font-black uppercase tracking-widest mb-0.5">
                Name
              </p>
              <p className="text-gray-900 font-bold text-sm tracking-tight">
                {contact.name}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-gray-50  group hover:border-primary-600/30 transition-all">
            <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all">
              <Mail className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-400 text-[9px] font-black uppercase tracking-widest mb-0.5">
                Email Address
              </p>
              <p className="text-gray-900 font-bold text-sm tracking-tight truncate">
                {contact.email}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-gray-50  group hover:border-primary-600/30 transition-all">
            <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-primary-600 group-hover:bg-primary-600 group-hover:text-white transition-all">
              <Phone className="w-5 h-5" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-gray-400 text-[9px] font-black uppercase tracking-widest mb-0.5">
                phone
              </p>
              <p className="text-gray-900 font-bold text-sm tracking-tight truncate">
                {contact.phone}
              </p>
            </div>
          </div>

          {contact.created_at && (
            <div className="flex items-center gap-4 bg-white p-5 rounded-2xl border border-gray-50  group hover:border-primary-600/30 transition-all md:col-span-2">
              <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-amber-500 group-hover:bg-primary-600 group-hover:text-white transition-all">
                <Calendar className="w-5 h-5" />
              </div>
              <div>
                <p className="text-gray-400 text-[9px] font-black uppercase tracking-widest mb-0.5">
                  Submitted On
                </p>
                <p className="text-gray-900 font-bold text-sm tracking-tight">
                  {new Date(contact.created_at).toLocaleDateString("en-US", {
                    weekday: "long",
                    year: "numeric",
                    month: "long",
                    day: "numeric",
                  })}{" "}
                  at{" "}
                  {new Date(contact.created_at).toLocaleTimeString("en-US", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Message Section */}
        <div className="space-y-4">
          <div className="w-fit">
            <p className="text-sm capitalize  bg-primary-50  px-3 py-2 font-bold  text-primary-500 ">subject : <span className="text-black font-light"> {contact.subject}</span> </p>
          </div>
          <h3 className="text-gray-900 font-black text-xs uppercase tracking-[0.3em] flex items-center gap-3">
            <MessageSquare className="w-4 h-4" /> Message Content{" "}
            <div className="h-[1px] flex-1 bg-gray-100" />
          </h3>
          <div className="bg-white p-8 rounded-2xl border border-gray-100 ">
            <p className="text-gray-700 text-base leading-relaxed whitespace-pre-line">
              {contact.message}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactDetails;
