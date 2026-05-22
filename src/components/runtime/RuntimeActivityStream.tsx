async function getActivity() {

  const res = await fetch(
    "http://localhost:3000/api/runtime/activity",
    {
      cache: "no-store"
    }
  );

  return res.json();
}

export default async function RuntimeActivityStream() {

  const data = await getActivity();

  return (
    <div className="rounded-2xl border border-neutral-900 bg-black p-6">

      <div className="text-xs uppercase tracking-[0.3em] text-neutral-500">
        Runtime Activity Stream
      </div>

      <h2 className="mt-4 text-3xl font-semibold text-white">
        Calm operational continuity visibility.
      </h2>

      <div className="mt-8 space-y-4">

        {data.events.map((event: any) => (

          <div
            key={event.id}
            className="rounded-xl border border-neutral-900 bg-neutral-950 p-4"
          >

            <div className="flex items-center justify-between">

              <div className="text-sm text-neutral-400 uppercase">
                {event.type}
              </div>

              <div className="text-xs text-neutral-600">
                {event.timestamp}
              </div>

            </div>

            <div className="mt-3 text-lg text-white">
              {event.title}
            </div>

            <div className="mt-2 text-sm text-neutral-400">
              {event.description}
            </div>

          </div>

        ))}

      </div>

    </div>
  );
}