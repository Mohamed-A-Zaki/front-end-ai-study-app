export type MemberRole = "Owner" | "Admin" | "Editor" | "Viewer";
export type MemberStatus = "Active" | "Invited" | "Suspended";
export type MemberRoleFilter = "all" | MemberRole;
export type MemberStatusFilter = "all" | MemberStatus;
export type MemberSort = "name-asc" | "name-desc" | "newest" | "activity";

export type Member = {
  id: string;
  name: string;
  email: string;
  initials: string;
  role: MemberRole;
  status: MemberStatus;
  joinedAt: number;
  tasks: number;
  notes: number;
};

export type MemberFilters = {
  query: string;
  role: MemberRoleFilter;
  status: MemberStatusFilter;
  sort: MemberSort;
};

export const members: Member[] = [
  {
    id: "usr-1",
    name: "Ada Lovelace",
    email: "ada@mono.app",
    initials: "AL",
    role: "Owner",
    status: "Active",
    joinedAt: Date.UTC(2024, 0, 12),
    tasks: 12,
    notes: 18,
  },
  {
    id: "usr-2",
    name: "Grace Hopper",
    email: "grace@mono.app",
    initials: "GH",
    role: "Admin",
    status: "Active",
    joinedAt: Date.UTC(2024, 2, 4),
    tasks: 9,
    notes: 14,
  },
  {
    id: "usr-3",
    name: "Alan Turing",
    email: "alan@mono.app",
    initials: "AT",
    role: "Editor",
    status: "Active",
    joinedAt: Date.UTC(2024, 5, 21),
    tasks: 6,
    notes: 11,
  },
  {
    id: "usr-4",
    name: "Katherine Johnson",
    email: "katherine@mono.app",
    initials: "KJ",
    role: "Editor",
    status: "Invited",
    joinedAt: Date.UTC(2025, 1, 9),
    tasks: 0,
    notes: 0,
  },
  {
    id: "usr-5",
    name: "Linus Torvalds",
    email: "linus@mono.app",
    initials: "LT",
    role: "Viewer",
    status: "Active",
    joinedAt: Date.UTC(2025, 4, 18),
    tasks: 3,
    notes: 2,
  },
  {
    id: "usr-6",
    name: "Margaret Hamilton",
    email: "margaret@mono.app",
    initials: "MH",
    role: "Viewer",
    status: "Suspended",
    joinedAt: Date.UTC(2025, 7, 30),
    tasks: 1,
    notes: 4,
  },
];

export const memberRoleOptions = [
  { value: "all", label: "All roles" },
  { value: "Owner", label: "Owner" },
  { value: "Admin", label: "Admin" },
  { value: "Editor", label: "Editor" },
  { value: "Viewer", label: "Viewer" },
];

export const memberStatusOptions = [
  { value: "all", label: "All statuses" },
  { value: "Active", label: "Active" },
  { value: "Invited", label: "Invited" },
  { value: "Suspended", label: "Suspended" },
];

export const memberSortOptions = [
  { value: "name-asc", label: "Name A-Z" },
  { value: "name-desc", label: "Name Z-A" },
  { value: "newest", label: "Newest first" },
  { value: "activity", label: "Most active" },
];

export function filterMembers(
  memberList: Member[],
  filters: MemberFilters,
): Member[] {
  const query = filters.query.trim().toLowerCase();

  return memberList
    .filter((member) => {
      const matchesQuery =
        !query ||
        member.name.toLowerCase().includes(query) ||
        member.email.toLowerCase().includes(query);

      if (!matchesQuery) return false;
      if (filters.role !== "all" && member.role !== filters.role) return false;
      if (filters.status !== "all" && member.status !== filters.status) {
        return false;
      }

      return true;
    })
    .sort((a, b) => {
      if (filters.sort === "name-desc") return b.name.localeCompare(a.name);
      if (filters.sort === "newest") return b.joinedAt - a.joinedAt;
      if (filters.sort === "activity") {
        return b.tasks + b.notes - (a.tasks + a.notes) || a.name.localeCompare(b.name);
      }

      return a.name.localeCompare(b.name);
    });
}

export function formatJoinedAt(timestamp: number): string {
  return new Date(timestamp).toLocaleDateString(undefined, {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
