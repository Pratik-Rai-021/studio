
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button";

const availableEvents = [
    {
        title: "Hyderabad Tech Summit 2024",
        date: "2024-11-15",
        location: "HITEX Exhibition Center",
        role: "Registration Desk",
    },
    {
        title: "Charminar Marathon",
        date: "2024-12-01",
        location: "People's Plaza",
        role: "Water Station Crew",
    },
    {
        title: "Annual Charity Gala",
        date: "2024-12-10",
        location: "Taj Krishna, Banjara Hills",
        role: "Guest Assistance",
    }
];

export default function VolunteerEventsPage() {
  return (
    <div className="space-y-6">
        <div className="flex justify-between items-center">
            <div>
                <h1 className="text-2xl font-bold font-headline">Available Events</h1>
                <p className="text-muted-foreground">Find volunteer opportunities that match your schedule and interests.</p>
            </div>
        </div>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {availableEvents.map((event, index) => (
                <Card key={index}>
                    <CardHeader>
                        <CardTitle>{event.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-2">
                        <p><span className="font-semibold">Date:</span> {event.date}</p>
                        <p><span className="font-semibold">Location:</span> {event.location}</p>
                        <p><span className="font-semibold">Role:</span> {event.role}</p>
                    </CardContent>
                    <div className="p-6 pt-0">
                        <Button className="w-full">Apply to Volunteer</Button>
                    </div>
                </Card>
            ))}
        </div>
    </div>
  )
}
