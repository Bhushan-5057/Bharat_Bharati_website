"use client";

import { useEffect, useMemo, useRef } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchUpcomingEvents } from "@/store/redux/slices/eventSlice";
import { fetchAllActivities } from "@/store/redux/slices/activitySlice";
import { AppDispatch, RootState } from "@/store/redux/store";

const formatToAmPm = (time?: string) => {
  if (!time) return "";
  const value = time.trim();
  const match = value.match(/^(\d{1,2}):(\d{2})(?::\d{2})?$/);
  if (!match) return value;

  const hours = Number(match[1]);
  const minutes = match[2];
  if (Number.isNaN(hours) || hours < 0 || hours > 23) return value;

  const suffix = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 || 12;
  return `${hour12}:${minutes} ${suffix}`;
};

const parseEventDate = (value?: string) => {
  if (!value?.trim()) return null;
  const raw = value.trim();

  const isoDate = new Date(raw);
  if (!Number.isNaN(isoDate.getTime())) return isoDate;

  const ddmmyyyyMatch = raw.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})$/);
  if (!ddmmyyyyMatch) return null;

  const day = Number(ddmmyyyyMatch[1]);
  const month = Number(ddmmyyyyMatch[2]);
  const year = Number(ddmmyyyyMatch[3]);
  const parsed = new Date(year, month - 1, day);

  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return null;
  }

  return parsed;
};

function TickerContent({ items }: { items: string[] }) {
  return (
    <div className="flex items-center whitespace-nowrap">
      {items.map((item, idx) => (
        <div
          key={`${item}-${idx}`}
          className="flex items-center px-4 sm:px-6 md:px-8 text-[11px] sm:text-sm md:text-[15px] font-bold tracking-[0.06em] text-[white]"
        >
          <span>{item}</span>
          <span className="ml-4 sm:ml-6 md:ml-8 h-1.5 w-1.5 rounded-full bg-[white]" />
        </div>
      ))}
    </div>
  );
}

export default function Notification() {
  const dispatch = useDispatch<AppDispatch>();
  const { upcomingEvents } = useSelector((state: RootState) => state.events);
  const { activities } = useSelector((state: RootState) => state.activities);
  const tickerRef = useRef<HTMLDivElement>(null);
  const tickerGroupRef = useRef<HTMLDivElement>(null);
  const animationRef = useRef<number | null>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartScrollRef = useRef(0);

  useEffect(() => {
    if (!upcomingEvents.length) {
      dispatch(fetchUpcomingEvents());
    }
    if (!activities.length) {
      dispatch(fetchAllActivities());
    }
  }, [dispatch, upcomingEvents.length, activities.length]);

  const {
    eventItems,
    activityItems,
    eventHeading,
    activityHeading,
  } = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const lastAllowedDate = new Date(today);
    lastAllowedDate.setDate(lastAllowedDate.getDate() + 15);

    const eventItems = upcomingEvents.flatMap((event) => {
      const items = [event.title].filter(Boolean) as string[];

      if (event.event_date) {
        const dateLabel =
          event.end_date && event.end_date !== event.event_date
            ? `${event.event_date} - ${event.end_date}`
            : event.event_date;
        items.push(`Date: ${dateLabel}`);
      }
      if (event.start_time || event.end_time) {
        const timeRange = [event.start_time, event.end_time]
          .map((time) => formatToAmPm(time))
          .filter(Boolean)
          .join(" - ");
        if (timeRange) items.push(`Time: ${timeRange}`);
      } else if (event.event_time) {
        items.push(`Time: ${formatToAmPm(event.event_time)}`);
      }
      if (event.venue) items.push(`Venue: ${event.venue}`);

      return items;
    });

    const upcomingActivities = activities.filter((activity) => {
      const startDate = parseEventDate(activity.event_date || activity.date);
      if (!startDate) return false;
      startDate.setHours(0, 0, 0, 0);

      const endDate = parseEventDate(activity.end_date) || startDate;
      endDate.setHours(0, 0, 0, 0);

      // Overlaps the next 15 days window
      return endDate >= today && startDate <= lastAllowedDate;
    });

    const activityItems = upcomingActivities
      .flatMap((activity) => {
        const items = [activity.title?.trim()]
          .filter(Boolean) as string[];

        const activityStartDate = activity.event_date || activity.date;
        const activityDate =
          activity.end_date &&
          activityStartDate &&
          activity.end_date !== activityStartDate
            ? `${activityStartDate} - ${activity.end_date}`
            : activityStartDate;
        const activityTime =
          activity.start_time || activity.end_time
            ? [activity.start_time, activity.end_time]
              .map((time) => formatToAmPm(time))
              .filter(Boolean)
              .join(" - ")
            : formatToAmPm(activity.event_time || activity.time);

        if (activityDate) items.push(`Date: ${activityDate}`);
        if (activityTime) items.push(`Time: ${activityTime}`);
        if (activity.venue) items.push(`Venue: ${activity.venue}`);

        return items;
      });

    return {
      eventItems: eventItems.length
        ? eventItems
        : ["No events are scheduled at the moment. Please stay tuned for upcoming announcements."],

      activityItems: activityItems.length
        ? activityItems
        : ["No activities are currently available. New updates will be shared soon."],

      eventHeading: "Upcoming Events :",

      activityHeading: "Upcoming Activities :",
    };
  }, [upcomingEvents, activities]);

  useEffect(() => {
    const ticker = tickerRef.current;
    if (!ticker) return;
    if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const scrollStep = () => {
      const loopWidth = tickerGroupRef.current?.scrollWidth || ticker.scrollWidth / 4;

      if (!isDraggingRef.current && loopWidth > 0) {
        ticker.scrollLeft += 0.8;

        if (ticker.scrollLeft >= loopWidth) {
          ticker.scrollLeft -= loopWidth;
        } else if (ticker.scrollLeft <= 0) {
          ticker.scrollLeft += loopWidth;
        }
      }

      animationRef.current = requestAnimationFrame(scrollStep);
    };

    animationRef.current = requestAnimationFrame(scrollStep);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  const normalizeTickerScroll = () => {
    const ticker = tickerRef.current;
    if (!ticker) return;

    const loopWidth = tickerGroupRef.current?.scrollWidth || ticker.scrollWidth / 4;
    if (loopWidth <= 0) return;

    if (ticker.scrollLeft >= loopWidth) {
      ticker.scrollLeft -= loopWidth;
    } else if (ticker.scrollLeft <= 0) {
      ticker.scrollLeft += loopWidth;
    }
  };

  const handleMouseDown = (event: React.MouseEvent<HTMLDivElement>) => {
    const ticker = tickerRef.current;
    if (!ticker) return;

    isDraggingRef.current = true;
    dragStartXRef.current = event.pageX;
    dragStartScrollRef.current = ticker.scrollLeft;
  };

  const stopDragging = () => {
    isDraggingRef.current = false;
  };

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const ticker = tickerRef.current;
    if (!isDraggingRef.current || !ticker) return;

    event.preventDefault();
    const walk = event.pageX - dragStartXRef.current;
    ticker.scrollLeft = dragStartScrollRef.current - walk;
    normalizeTickerScroll();
  };

  return (
    <div className="w-full bg-saffron">
      <div
        ref={tickerRef}
        className="relative overflow-hidden py-2 sm:py-2.5 cursor-grab select-none active:cursor-grabbing"
        onMouseDown={handleMouseDown}
        onMouseLeave={() => {
          stopDragging();
        }}
        onMouseUp={stopDragging}
        onMouseMove={handleMouseMove}
      >
        <div className="flex w-max">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              ref={index === 0 ? tickerGroupRef : undefined}
              className="flex items-center w-max"
            >
              <h2 className="text-[11px] sm:text-sm md:text-[15px] font-bold tracking-[0.06em] text-[white] whitespace-nowrap">
                {eventHeading}
              </h2>
              <TickerContent items={eventItems} />
              <h2 className="text-[11px] sm:text-sm md:text-[15px] font-bold tracking-[0.06em] text-[white] whitespace-nowrap">
                {activityHeading}
              </h2>
              <TickerContent items={activityItems} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
