import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "@/components/ui/alert-dialog";
import { useToast } from "@/hooks/use-toast";
import UserFormDialog from "./UserFormDialog";
import type { User, UserRole, UserStatus } from "./types";

const sampleUsers: User[] = [
  { id: crypto.randomUUID(), name: "Alex Cooper", email: "alex@figma.com", role: "Admin", status: "Active" },
  { id: crypto.randomUUID(), name: "Jamie Lee", email: "jamie@figma.com", role: "Editor", status: "Invited" },
  { id: crypto.randomUUID(), name: "Taylor Kim", email: "taylor@figma.com", role: "Viewer", status: "Suspended" },
];

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();
}

const storageKey = "lovable.users";

const UserList: React.FC = () => {
  const { toast } = useToast();
  const [users, setUsers] = React.useState<User[]>([]);
  const [query, setQuery] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [editing, setEditing] = React.useState<User | null>(null);

  React.useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    if (saved) {
      setUsers(JSON.parse(saved));
    } else {
      setUsers(sampleUsers);
    }
  }, []);

  React.useEffect(() => {
    localStorage.setItem(storageKey, JSON.stringify(users));
  }, [users]);

  const filtered = users.filter((u) => {
    const q = query.toLowerCase();
    return (
      u.name.toLowerCase().includes(q) ||
      u.email.toLowerCase().includes(q) ||
      u.role.toLowerCase().includes(q) ||
      u.status.toLowerCase().includes(q)
    );
  });

  const handleCreate = (data: Omit<User, "id">) => {
    const newUser: User = { id: crypto.randomUUID(), ...data };
    setUsers((prev) => [newUser, ...prev]);
    setOpen(false);
    toast({ title: "User created", description: `${data.name} was added.` });
  };

  const handleUpdate = (data: Omit<User, "id">) => {
    if (!editing) return;
    setUsers((prev) => prev.map((u) => (u.id === editing.id ? { ...u, ...data } : u)));
    setEditing(null);
    setOpen(false);
    toast({ title: "Changes saved", description: `${data.name} was updated.` });
  };

  const handleDelete = (id: string) => {
    const user = users.find((u) => u.id === id);
    setUsers((prev) => prev.filter((u) => u.id !== id));
    toast({ title: "User removed", description: `${user?.name ?? "User"} was deleted.` });
  };

  const startEdit = (user: User) => {
    setEditing(user);
    setOpen(true);
  };

  return (
    <Card className="shadow-[var(--shadow-elegant)]">
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <CardTitle className="text-xl">Team members</CardTitle>
        <div className="flex w-full sm:w-auto gap-2">
          <Input
            placeholder="Search name, email, role, status"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full sm:w-[320px]"
          />
          <Button variant="hero" onClick={() => { setEditing(null); setOpen(true); }}>Add user</Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="rounded-md border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead className="hidden md:table-cell">Email</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((u) => (
                <TableRow key={u.id}>
                  <TableCell>
                    <div className="flex items-center gap-3">
                      <Avatar>
                        <AvatarFallback>{initials(u.name)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{u.name}</div>
                        <div className="text-sm text-muted-foreground md:hidden">{u.email}</div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell className="hidden md:table-cell">{u.email}</TableCell>
                  <TableCell>
                    <Badge variant="secondary">{u.role}</Badge>
                  </TableCell>
                  <TableCell>
                    {u.status === "Active" && <Badge>{u.status}</Badge>}
                    {u.status === "Invited" && <Badge variant="outline">{u.status}</Badge>}
                    {u.status === "Suspended" && <Badge variant="destructive">{u.status}</Badge>}
                  </TableCell>
                  <TableCell className="text-right space-x-2">
                    <Button variant="soft" size="sm" onClick={() => startEdit(u)}>Edit</Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button variant="destructive" size="sm">Delete</Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Delete {u.name}?</AlertDialogTitle>
                          <AlertDialogDescription>
                            This action cannot be undone. This will permanently delete the user.
                          </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Cancel</AlertDialogCancel>
                          <AlertDialogAction onClick={() => handleDelete(u.id)}>Delete</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </TableCell>
                </TableRow>
              ))}
              {filtered.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="h-24 text-center text-muted-foreground">
                    No users found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>

      <UserFormDialog
        open={open}
        onOpenChange={setOpen}
        initialUser={editing}
        onSubmit={(data) => (editing ? handleUpdate(data) : handleCreate(data))}
      />
    </Card>
  );
};

export default UserList;
