import { useMemo, useState } from "react";
import { Link } from "react-router";
import { Menu } from "@mantine/core";
import {
  IconDots,
  IconListCheck,
  IconMail,
  IconNotes,
  IconUsers,
} from "@tabler/icons-react";
import { cx } from "../../../shared/lib/cx";
import {
  filterMembers,
  formatJoinedAt,
  memberRoleOptions,
  memberSortOptions,
  memberStatusOptions,
  type Member,
  type MemberRoleFilter,
  type MemberSort,
  type MemberStatusFilter,
} from "../member-data";
import { AdminTableToolbar } from "./AdminTableToolbar";

type MemberTableProps = {
  members: Member[];
};

export function MemberTable({ members }: MemberTableProps) {
  const [query, setQuery] = useState("");
  const [role, setRole] = useState<MemberRoleFilter>("all");
  const [status, setStatus] = useState<MemberStatusFilter>("all");
  const [sort, setSort] = useState<MemberSort>("name-asc");

  const filteredMembers = useMemo(
    () => filterMembers(members, { query, role, status, sort }),
    [members, query, role, status, sort],
  );

  const isFiltered =
    query.trim() !== "" ||
    role !== "all" ||
    status !== "all" ||
    sort !== "name-asc";

  const resetFilters = () => {
    setQuery("");
    setRole("all");
    setStatus("all");
    setSort("name-asc");
  };

  return (
    <section id="members" className="ds-panel scroll-mt-4 overflow-hidden">
      <header className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink bg-surface-muted px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
          <IconUsers size={18} stroke={2.2} />
          <h2 className="text-sm font-black uppercase tracking-[0.16em]">
            Members
          </h2>
        </div>
        <span className="ds-chip">
          {filteredMembers.length} of {members.length}
        </span>
      </header>

      <div className="flex flex-col gap-4 p-4 sm:p-5">
        <AdminTableToolbar
          searchLabel="Search members"
          searchPlaceholder="Filter by name or email..."
          query={query}
          onQueryChange={setQuery}
          filterLabel="Role"
          filterValue={role}
          filterOptions={memberRoleOptions}
          onFilterChange={(value) => setRole(value as MemberRoleFilter)}
          secondaryFilterLabel="Status"
          secondaryFilterValue={status}
          secondaryFilterOptions={memberStatusOptions}
          onSecondaryFilterChange={(value) =>
            setStatus(value as MemberStatusFilter)
          }
          sortValue={sort}
          sortOptions={memberSortOptions}
          onSortChange={(value) => setSort(value as MemberSort)}
          resultCount={filteredMembers.length}
          totalCount={members.length}
          isFiltered={isFiltered}
          onClear={resetFilters}
        />

        {filteredMembers.length === 0 ? (
          <div className="rounded-brutal border-2 border-dashed border-ink/30 px-6 py-12 text-center">
            <div className="ds-icon-box mx-auto mb-4 h-12 w-12">
              <IconUsers size={22} stroke={2.2} />
            </div>
            <p className="text-sm font-bold">No members match these filters.</p>
            <p className="mt-1 text-xs text-muted">
              Adjust the search or reset the filters to see the full team.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[860px] border-collapse text-left">
              <thead>
                <tr className="border-b-2 border-ink text-[10px] font-black uppercase tracking-[0.16em] text-muted">
                  <th className="px-3 py-3">Member</th>
                  <th className="px-3 py-3">Role</th>
                  <th className="px-3 py-3">Status</th>
                  <th className="px-3 py-3">Activity</th>
                  <th className="px-3 py-3">Joined</th>
                  <th className="px-3 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-line">
                {filteredMembers.map((member) => (
                  <tr
                    key={member.id}
                    className="align-middle hover:bg-surface-muted"
                  >
                    <td className="px-3 py-3">
                      <div className="flex items-center gap-3">
                        <div className="ds-icon-box h-9 w-9 shrink-0 bg-ink text-[10px] font-black text-paper">
                          {member.initials}
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-bold">{member.name}</p>
                          <p className="mt-0.5 truncate text-xs text-muted">
                            {member.email}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={cx(
                          "ds-chip",
                          member.role === "Owner" && "bg-ink text-paper",
                        )}
                      >
                        {member.role}
                      </span>
                    </td>
                    <td className="px-3 py-3">
                      <span
                        className={cx(
                          "ds-chip",
                          member.status === "Active" && "bg-ink text-paper",
                          member.status === "Suspended" &&
                            "border-danger text-danger",
                        )}
                      >
                        {member.status}
                      </span>
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-xs font-medium text-muted">
                      {member.tasks} tasks / {member.notes} notes
                    </td>
                    <td className="whitespace-nowrap px-3 py-3 text-xs font-medium text-muted">
                      {formatJoinedAt(member.joinedAt)}
                    </td>
                    <td className="px-3 py-3 text-right">
                      <Menu position="bottom-end" width={190} withinPortal>
                        <Menu.Target>
                          <button
                            type="button"
                            aria-label={`Open actions for ${member.name}`}
                            className="ds-press inline-flex h-8 w-8 items-center justify-center border-2 border-ink bg-paper shadow-brutal-sm hover:bg-ink hover:text-paper"
                          >
                            <IconDots size={16} stroke={2.4} />
                          </button>
                        </Menu.Target>
                        <Menu.Dropdown className="rounded-brutal border-2 border-ink bg-paper shadow-brutal">
                          <Menu.Label className="text-[10px] font-bold uppercase tracking-[0.16em] text-muted">
                            Related links
                          </Menu.Label>
                          <Menu.Item
                            component={Link}
                            to="/tasks"
                            leftSection={<IconListCheck size={16} stroke={2.2} />}
                            className="text-xs font-bold"
                          >
                            View tasks
                          </Menu.Item>
                          <Menu.Item
                            component={Link}
                            to="/notes"
                            leftSection={<IconNotes size={16} stroke={2.2} />}
                            className="text-xs font-bold"
                          >
                            View notes
                          </Menu.Item>
                          <Menu.Item
                            component="a"
                            href={`mailto:${member.email}`}
                            leftSection={<IconMail size={16} stroke={2.2} />}
                            className="text-xs font-bold"
                          >
                            Email member
                          </Menu.Item>
                        </Menu.Dropdown>
                      </Menu>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
