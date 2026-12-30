import { EventGallery } from "@/components/event-gallery";
import { Section } from "@/components/section";
import { EVENTS } from "@/lib/data";

export function Events() {
  return (
    <Section id="events">
      <EventGallery events={EVENTS} />
    </Section>
  );
}
