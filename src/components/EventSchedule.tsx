import { motion } from "motion/react";
import { Clock, Bell, Users } from "lucide-react";
import { Button } from "./ui/button";
import { ScrollArea } from "./ui/scroll-area";

const mockEvents = [
  {
    id: 1,
    title: "Live Singing Battle",
    time: "12:00 PM",
    category: "Music",
    participants: 145,
    isLive: true,
    color: "#FF9F4A",
  },
  {
    id: 2,
    title: "Dance Showcase",
    time: "1:00 PM",
    category: "Dance",
    participants: 89,
    isLive: false,
    color: "#FF9F4A",
  },
  {
    id: 3,
    title: "Digital Art Competition",
    time: "2:00 PM",
    category: "Art",
    participants: 67,
    isLive: false,
    color: "#FF9F4A",
  },
  {
    id: 4,
    title: "Comedy Open Mic",
    time: "3:00 PM",
    category: "Comedy",
    participants: 123,
    isLive: false,
    color: "#FF9F4A",
  },
  {
    id: 5,
    title: "Photography Challenge",
    time: "4:00 PM",
    category: "Photography",
    participants: 98,
    isLive: false,
    color: "#FF9F4A",
  },
  {
    id: 6,
    title: "Rap Freestyle Session",
    time: "5:00 PM",
    category: "Music",
    participants: 156,
    isLive: false,
    color: "#FF9F4A",
  },
];

export function EventSchedule() {
  return (
    <div className="bg-white h-full flex flex-col">
      {/* Header */}
      <div className="px-4 py-4 border-b border-gray-100">
        <h3 className="text-gray-900 mb-1">Hourly Events</h3>
        <p className="text-gray-600 text-sm">Join live talent shows every hour</p>
      </div>

      {/* Timeline */}
      <ScrollArea className="flex-1">
        <div className="p-4 pb-20 space-y-4">
          {mockEvents.map((event, index) => (
            <motion.div
              key={event.id}
              className={`relative rounded-2xl overflow-hidden ${
                event.isLive ? "bg-[#FF9F4A] text-white" : "bg-white"
              } border-l-4 border-[#FF9F4A] shadow-sm`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              {event.isLive && (
                <div className="absolute top-3 right-3">
                  <motion.div
                    className="flex items-center gap-2 bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full"
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <div className="w-2 h-2 bg-white rounded-full" />
                    <span className="text-xs">LIVE NOW</span>
                  </motion.div>
                </div>
              )}

              <div className="p-4">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h4
                      className={event.isLive ? "text-white" : "text-gray-900"}
                    >
                      {event.title}
                    </h4>
                    <div
                      className={`flex items-center gap-2 mt-2 ${
                        event.isLive ? "text-white/90" : "text-gray-600"
                      }`}
                    >
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{event.time}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs ${
                        event.isLive
                          ? "bg-white/20 text-white"
                          : "bg-[#F4F4F4] text-gray-700"
                      }`}
                    >
                      {event.category}
                    </span>
                    <div
                      className={`flex items-center gap-1 text-sm ${
                        event.isLive ? "text-white/90" : "text-gray-600"
                      }`}
                    >
                      <Users className="w-4 h-4" />
                      <span>{event.participants}</span>
                    </div>
                  </div>

                  {event.isLive ? (
                    <Button className="bg-white text-[#FF9F4A] hover:bg-white/90 rounded-xl px-6">
                      Join Now
                    </Button>
                  ) : (
                    <Button
                      variant="outline"
                      className="border-[#FF9F4A] text-[#FF9F4A] hover:bg-[#FF9F4A] hover:text-white rounded-xl px-4"
                    >
                      <Bell className="w-4 h-4 mr-1" />
                      Remind
                    </Button>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
