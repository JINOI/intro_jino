import { motion } from "motion/react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { GlassCard } from "./GlassCard";
import { useState } from "react";
import { Send } from "lucide-react";

interface GuestbookForm {
  name: string;
  message: string;
}

interface Message {
  id: string;
  name: string;
  message: string;
  date: string;
}

const DUMMY_MESSAGES: Message[] = [
  {
    id: "1",
    name: "Alice",
    message: "Love the glassmorphism design! So clean.",
    date: "2023-10-25"
  },
  {
    id: "2",
    name: "Bob",
    message: "Great portfolio, let's connect on LinkedIn.",
    date: "2023-10-26"
  }
];

export function GuestbookSection() {
  const { register, handleSubmit, reset } = useForm<GuestbookForm>();
  const [messages, setMessages] = useState<Message[]>(DUMMY_MESSAGES);

  const onSubmit = (data: GuestbookForm) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      name: data.name,
      message: data.message,
      date: new Date().toISOString().split("T")[0]
    };
    
    setMessages([newMessage, ...messages]);
    toast.success("Message left successfully!");
    reset();
  };

  return (
    <section className="py-20 px-4 md:px-8 max-w-4xl mx-auto w-full" id="guestbook">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.6 }}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-gray-50 mb-4">
            Guestbook
          </h2>
          <p className="text-gray-600 dark:text-gray-400">
            Leave a message for me!
          </p>
        </div>

        <GlassCard className="mb-12">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            <div>
              <input
                {...register("name", { required: true })}
                placeholder="Your Name"
                className="w-full bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/5 rounded-xl px-4 py-3 text-gray-900 dark:text-gray-100 placeholder-gray-500 outline-none focus:ring-2 focus:ring-indigo-500 transition-all backdrop-blur-sm"
              />
            </div>
            <div>
              <textarea
                {...register("message", { required: true })}
                placeholder="Your Message..."
                rows={3}
                className="w-full bg-white/10 dark:bg-black/10 border border-white/20 dark:border-white/5 rounded-xl px-4 py-3 text-gray-900 dark:text-gray-100 placeholder-gray-500 outline-none focus:ring-2 focus:ring-indigo-500 transition-all backdrop-blur-sm resize-none"
              />
            </div>
            <button
              type="submit"
              className="flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-indigo-500 to-violet-500 hover:from-indigo-600 hover:to-violet-600 text-white rounded-xl font-medium shadow-lg shadow-indigo-500/30 hover:scale-105 transition-all"
            >
              <span>Leave Message</span>
              <Send className="w-4 h-4" />
            </button>
          </form>
        </GlassCard>

        <div className="space-y-4">
          {messages.map((msg, index) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <GlassCard className="!p-5">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-900 dark:text-gray-100">
                    {msg.name}
                  </h4>
                  <span className="text-xs text-gray-500">
                    {msg.date}
                  </span>
                </div>
                <p className="text-gray-700 dark:text-gray-300 text-sm md:text-base">
                  {msg.message}
                </p>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
