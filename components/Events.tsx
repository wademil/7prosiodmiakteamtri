import { events } from "@/data/events";

export default function Events() {
  return (
    <section id="events" className="py-20 bg-gray-100">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl sm:text-5xl font-bold text-center text-gray-700 mb-12">
          Wydarzenia
        </h2>

        <div className="flex flex-wrap justify-center gap-8">
          {events.map((event, i) => (
            <a
              key={i}
              href={event.link}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-transform transition-shadow duration-300 max-w-sm w-full"
            >
              <h3 className="text-xl font-semibold mb-2 text-gray-800 text-center">
                {event.title}
              </h3>
              <p className="text-gray-500 text-sm sm:text-base mb-1 text-center">
                {event.date}
              </p>
              <p className="text-gray-500 text-sm sm:text-base text-center">
                {event.location}
              </p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}