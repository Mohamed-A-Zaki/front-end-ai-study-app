import { describe, expect, it } from "vitest";
import {
  filterMembers,
  formatJoinedAt,
  members,
  type Member,
} from "./member-data";

const team: Member[] = [
  {
    id: "1",
    name: "Ada Lovelace",
    email: "ada@mono.app",
    initials: "AL",
    role: "Owner",
    status: "Active",
    joinedAt: 100,
    tasks: 4,
    notes: 6,
  },
  {
    id: "2",
    name: "Grace Hopper",
    email: "grace@mono.app",
    initials: "GH",
    role: "Admin",
    status: "Invited",
    joinedAt: 300,
    tasks: 2,
    notes: 3,
  },
  {
    id: "3",
    name: "Alan Turing",
    email: "alan@mono.app",
    initials: "AT",
    role: "Editor",
    status: "Active",
    joinedAt: 200,
    tasks: 5,
    notes: 1,
  },
];

describe("member data", () => {
  it("filters members by query, role, and status", () => {
    expect(
      filterMembers(team, {
        query: "grace",
        role: "all",
        status: "all",
        sort: "name-asc",
      }),
    ).toEqual([team[1]]);
    expect(
      filterMembers(team, {
        query: "",
        role: "Editor",
        status: "all",
        sort: "name-asc",
      }),
    ).toEqual([team[2]]);
    expect(
      filterMembers(team, {
        query: "",
        role: "all",
        status: "Active",
        sort: "name-asc",
      }),
    ).toEqual([team[0], team[2]]);
  });

  it("sorts members by name, join date, and activity", () => {
    expect(
      filterMembers(team, {
        query: "",
        role: "all",
        status: "all",
        sort: "name-desc",
      }),
    ).toEqual([team[1], team[2], team[0]]);
    expect(
      filterMembers(team, {
        query: "",
        role: "all",
        status: "all",
        sort: "newest",
      }),
    ).toEqual([team[1], team[2], team[0]]);
    expect(
      filterMembers(team, {
        query: "",
        role: "all",
        status: "all",
        sort: "activity",
      }),
    ).toEqual([team[0], team[2], team[1]]);
  });

  it("ships a stable demo team", () => {
    expect(members).toHaveLength(6);
    expect(members.filter((member) => member.status === "Active")).toHaveLength(
      4,
    );
  });

  it("formats join dates", () => {
    const timestamp = new Date(2025, 4, 18).getTime();

    expect(formatJoinedAt(timestamp)).toContain("2025");
  });
});
