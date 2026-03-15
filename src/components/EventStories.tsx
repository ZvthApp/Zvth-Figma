import { ScrollArea } from "./ui/scroll-area";
import { EventStoryCircle } from "./EventStoryCircle";
import { toast } from "sonner@2.0.3";

interface Event {
  id: number;
  title: string;
  startTime: string;
  category: string;
  status: "live" | "upcoming" | "completed";
  minutesLeft?: number;
  minutesAgo?: number;
}

const mockEvents: Event[] = [
  {
    id: 1,
    title: "Live Singing",
    startTime: "12:00 PM",
    category: "Music",
    status: "live",
    minutesLeft: 35,
  },
  {
    id: 2,
    title: "Dance Show",
    startTime: "1:00 PM",
    category: "Dance",
    status: "upcoming",
    minutesLeft: 45,
  },
  {
    id: 3,
    title: "Art Contest",
    startTime: "2:00 PM",
    category: "Art",
    status: "upcoming",
    minutesLeft: 105,
  },
  {
    id: 4,
    title: "Comedy",
    startTime: "11:00 AM",
    category: "Comedy",
    status: "completed",
    minutesAgo: 25,
  },
  {
    id: 5,
    title: "Photo Hunt",
    startTime: "3:00 PM",
    category: "Photo",
    status: "upcoming",
    minutesLeft: 165,
  },
  {
    id: 6,
    title: "Rap Battle",
    startTime: "4:00 PM",
    category: "Music",
    status: "upcoming",
    minutesLeft: 225,
  },
];

export function EventStories() {
  const handleEventClick = (title: string, status: string) => {
    if (status === "live") {
      toast.success(`Joining ${title}!`, {
        description: "Event is live now",
      });
    } else if (status === "upcoming") {
      toast.info(`${title} reminder set!`, {
        description: "We'll notify you when it starts",
      });
    } else {
      toast.info(`${title} has ended`, {
        description: "Check highlights",
      });
    }
  };

  return (
    <div className="bg-white border-b border-gray-100 py-3">
      <ScrollArea className="w-full whitespace-nowrap">
        <div className="flex gap-4 px-4">
          {mockEvents.map((event, index) => (
            <EventStoryCircle
              key={event.id}
              {...event}
              index={index}
              onClick={() => handleEventClick(event.title, event.status)}
            />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}