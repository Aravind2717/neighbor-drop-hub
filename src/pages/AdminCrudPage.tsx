import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useToast } from "@/hooks/use-toast";
import { getAll, createRecord, updateRecord, deleteRecord, countRows, TableName } from "@/services/db";
import { Pencil, Plus, Trash2 } from "lucide-react";

const TABLES: { name: TableName; label: string; fields: string[] }[] = [
  { name: "profiles", label: "Profiles", fields: ["display_name", "phone", "community", "avatar_url"] },
  { name: "user_roles", label: "User Roles", fields: ["user_id", "role"] },
  { name: "shops", label: "Shops", fields: ["owner_id", "name", "type", "description", "community", "image_url", "delivery_time", "active"] },
  { name: "products", label: "Products", fields: ["shop_id", "name", "description", "price", "stock", "image_url", "active"] },
  { name: "orders", label: "Orders", fields: ["customer_id", "shop_id", "rider_id", "status", "total", "delivery_address", "notes"] },
  { name: "order_items", label: "Order Items", fields: ["order_id", "product_id", "quantity", "unit_price"] },
  { name: "deliveries", label: "Deliveries", fields: ["order_id", "rider_id", "status", "payout"] },
];

const PAGE_SIZE = 10;

const AdminCrudPage = () => {
  const [tableIdx, setTableIdx] = useState(0);
  const [rows, setRows] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [editing, setEditing] = useState<any | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const { toast } = useToast();

  const table = TABLES[tableIdx];
  const cols = useMemo(() => ["id", ...table.fields, "created_at"], [table]);

  const load = async () => {
    setLoading(true);
    try {
      const filters = search.trim() && table.fields.includes("name")
        ? [{ column: "name", op: "ilike" as const, value: `%${search.trim()}%` }]
        : [];
      const [data, count] = await Promise.all([
        getAll(table.name, { orderBy: { column: "created_at", ascending: false }, limit: PAGE_SIZE, offset: page * PAGE_SIZE, filters }),
        countRows(table.name, { filters }),
      ]);
      setRows(data);
      setTotal(count);
    } catch (e: any) {
      toast({ title: "Failed to load", description: e?.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { setPage(0); }, [tableIdx, search]);
  useEffect(() => { load(); }, [tableIdx, page, search]);

  const openCreate = () => {
    const blank: Record<string, any> = {};
    table.fields.forEach((f) => (blank[f] = ""));
    setEditing(blank);
    setDialogOpen(true);
  };

  const openEdit = (row: any) => {
    setEditing({ ...row });
    setDialogOpen(true);
  };

  const save = async () => {
    if (!editing) return;
    const payload: Record<string, any> = {};
    table.fields.forEach((f) => {
      const v = editing[f];
      if (v === "" || v === undefined) return;
      payload[f] = v;
    });
    try {
      if (editing.id) {
        await updateRecord(table.name, editing.id, payload);
        toast({ title: "Updated" });
      } else {
        await createRecord(table.name, payload);
        toast({ title: "Created" });
      }
      setDialogOpen(false);
      setEditing(null);
      load();
    } catch (e: any) {
      toast({ title: "Save failed", description: e?.message, variant: "destructive" });
    }
  };

  const confirmDelete = async () => {
    if (!deleteId) return;
    try {
      await deleteRecord(table.name, deleteId);
      toast({ title: "Deleted" });
      load();
    } catch (e: any) {
      toast({ title: "Delete failed", description: e?.message, variant: "destructive" });
    } finally {
      setDeleteId(null);
    }
  };

  const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));

  return (
    <div className="min-h-screen bg-muted/30 p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <Link to="/dashboard/admin" className="text-sm text-muted-foreground hover:text-foreground">← Back to dashboard</Link>
            <h1 className="text-2xl font-bold text-foreground mt-2">Admin: Manage Data</h1>
            <p className="text-muted-foreground text-sm">Create, edit, and delete records across all tables.</p>
          </div>
          <Button onClick={openCreate} className="gradient-primary text-primary-foreground rounded-full">
            <Plus className="h-4 w-4 mr-1" /> New {table.label.replace(/s$/, "")}
          </Button>
        </div>

        <div className="bg-card border rounded-2xl p-4 shadow-sm space-y-4">
          <div className="flex gap-3 flex-wrap">
            <Select value={String(tableIdx)} onValueChange={(v) => setTableIdx(Number(v))}>
              <SelectTrigger className="w-56"><SelectValue /></SelectTrigger>
              <SelectContent>
                {TABLES.map((t, i) => <SelectItem key={t.name} value={String(i)}>{t.label}</SelectItem>)}
              </SelectContent>
            </Select>
            <Input
              placeholder={table.fields.includes("name") ? "Search by name..." : "Search disabled for this table"}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="max-w-xs"
              disabled={!table.fields.includes("name")}
            />
          </div>

          <div className="overflow-auto border rounded-lg">
            <Table>
              <TableHeader>
                <TableRow>
                  {cols.map((c) => <TableHead key={c}>{c}</TableHead>)}
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loading ? (
                  <TableRow><TableCell colSpan={cols.length + 1} className="text-center text-muted-foreground py-8">Loading...</TableCell></TableRow>
                ) : rows.length === 0 ? (
                  <TableRow><TableCell colSpan={cols.length + 1} className="text-center text-muted-foreground py-8">No records found.</TableCell></TableRow>
                ) : rows.map((row) => (
                  <TableRow key={row.id}>
                    {cols.map((c) => (
                      <TableCell key={c} className="max-w-[200px] truncate text-xs">
                        {row[c] === null || row[c] === undefined ? "—" : String(row[c])}
                      </TableCell>
                    ))}
                    <TableCell className="text-right whitespace-nowrap">
                      <Button variant="ghost" size="icon" onClick={() => openEdit(row)}><Pencil className="h-4 w-4" /></Button>
                      <Button variant="ghost" size="icon" onClick={() => setDeleteId(row.id)}><Trash2 className="h-4 w-4 text-destructive" /></Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>Page {page + 1} of {totalPages} • {total} record{total === 1 ? "" : "s"}</span>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" disabled={page === 0} onClick={() => setPage((p) => p - 1)}>Previous</Button>
              <Button variant="outline" size="sm" disabled={page + 1 >= totalPages} onClick={() => setPage((p) => p + 1)}>Next</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Create / Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-lg max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{editing?.id ? `Edit ${table.label}` : `New ${table.label.replace(/s$/, "")}`}</DialogTitle>
          </DialogHeader>
          <div className="space-y-3">
            {editing && table.fields.map((f) => (
              <div key={f}>
                <Label htmlFor={f}>{f}</Label>
                <Input
                  id={f}
                  value={editing[f] ?? ""}
                  onChange={(e) => setEditing({ ...editing, [f]: e.target.value })}
                  placeholder={f}
                />
              </div>
            ))}
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>Cancel</Button>
            <Button onClick={save} className="gradient-primary text-primary-foreground">Save</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this record?</AlertDialogTitle>
            <AlertDialogDescription>This action cannot be undone.</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={confirmDelete} className="bg-destructive text-destructive-foreground">Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminCrudPage;
