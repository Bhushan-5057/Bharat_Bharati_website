"use client";

import { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { IMAGES } from "@/app/lib/uilts";
import { AppDispatch, RootState } from "@/store/redux/store";
import { fetchMembers, Member } from "@/store/redux/slices/membersSlice";

const splitMembers = (members: Member[]) => {
  const middle = Math.ceil(members.length / 2);
  return [members.slice(0, middle), members.slice(middle)];
};

const normalizeCategory = (category: string) =>
  category.toLowerCase().replace(/\s+/g, " ").trim();

const getMemberCategoryKey = (category: string) => {
  const normalizedCategory = normalizeCategory(category);

  if (
    normalizedCategory.includes("national core") &&
    (normalizedCategory.includes("commitee") ||
      normalizedCategory.includes("committee"))
  ) {
    return "national core commitee";
  }

  if (
    normalizedCategory.includes("national excutive") ||
    normalizedCategory.includes("national executive")
  ) {
    return "national excutive council";
  }

  return normalizedCategory || "members";
};

const orderedCategoryLabels: Record<string, string> = {
  "national core commitee": "National Core Committee",
  "national excutive council": "National Executive Council",
};

const MembersCategory = ({
  category,
  members,
}: {
  category: string;
  members: Member[];
}) => {
  const [leftMembers, rightMembers] = splitMembers(members);

  return (
    <div className="mb-10 last:mb-0">
      <h3 className="mb-5 inline-block border-b border-gold pb-1 text-2xl! font-bold text-gold! md:text-2xl">
        {category}
      </h3>
      <div className="grid grid-cols-1 gap-x-10 gap-y-2 text-left md:grid-cols-2">
        {[leftMembers, rightMembers].map((columnMembers, columnIndex) => (
          <ul key={columnIndex} className="space-y-2">
            {columnMembers.map((item) => (
              <li key={item.id} className="text-[15px] leading-7 sm:text-base">
                <span className="mr-2 text-gold!">▸</span>
                <span className="font-medium text-white!">{item.name}</span>
                {item.designation ? (
                  <span className="text-white"> — {item.designation}</span>
                ) : null}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};

export default function MembersSection() {
  const dispatch = useDispatch<AppDispatch>();
  const { members, loading, error } = useSelector((state: RootState) => state.members);

  useEffect(() => {
    dispatch(fetchMembers());
  }, [dispatch]);

  const membersByCategory = useMemo(() => {
    return members.reduce<Record<string, Member[]>>((groupedMembers, member) => {
      const categoryKey = getMemberCategoryKey(member.category || "Members");
      groupedMembers[categoryKey] = groupedMembers[categoryKey] ?? [];
      groupedMembers[categoryKey].push(member);
      return groupedMembers;
    }, {});
  }, [members]);

  const memberCategories = useMemo(() => {
    const categoryOrder = ["National Core Commitee", "National Excutive Council"];
    return Object.entries(membersByCategory)
      .sort(([a], [b]) => categoryOrder.indexOf(a) - categoryOrder.indexOf(b))
      .map(([categoryKey, grouped]) => ({
        category: orderedCategoryLabels[categoryKey] || categoryKey,
        members: grouped,
      }));
  }, [membersByCategory]);

  return (
    <section
      className="relative w-full overflow-hidden bg-cover bg-center text-white"
      style={{ backgroundImage: `url(${IMAGES.Footer})` }}
    >
      <div className="absolute inset-0 bg-navy-deep/88" />
      <div className="relative z-10 container-trust px-4 py-14 sm:py-16 md:py-20">
        {loading ? (
          <p className="text-center font-medium">Loading members...</p>
        ) : error ? (
          <p className="text-center font-medium">Members are not available right now.</p>
        ) : memberCategories.length === 0 ? (
          <p className="text-center font-medium">No members found.</p>
        ) : (
          memberCategories.map(({ category, members: categoryMembers }) => (
            <MembersCategory key={category} category={category} members={categoryMembers} />
          ))
        )}
      </div>
    </section>
  );
}
