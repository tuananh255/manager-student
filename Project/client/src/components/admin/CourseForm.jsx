import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function CourseForm({ open, setOpen, form, setForm, majors, faculties, filteredTeachers, onSubmit, editingId, setEditingId }) {
  useEffect(() => {
    if (!open) {
      setEditingId(null);
      setForm({ code:"", name:"", credit:3, program:"", description:"", majorId:"", teacherIds:[], prerequisites:[] });
    }
  }, [open]);

  return (
    <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
      <DialogHeader>
        <DialogTitle>{editingId ? "Cập nhật môn học" : "Thêm môn học"}</DialogTitle>
      </DialogHeader>
      <form onSubmit={onSubmit} className="space-y-4 mt-4">
        <div><Label>Mã môn học</Label><Input value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} required /></div>
        <div><Label>Tên môn học</Label><Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
        <div><Label>Số tín chỉ</Label><Input type="number" value={form.credit} onChange={(e) => setForm({ ...form, credit: Number(e.target.value) })} /></div>
        <div><Label>Chương trình</Label><Input value={form.program} onChange={(e) => setForm({ ...form, program: e.target.value })} /></div>
        <div>
          <Label>Ngành</Label>
          <select value={form.majorId} onChange={(e) => setForm({ ...form, majorId: e.target.value })} className="w-full border p-2 rounded">
            <option value="">Chọn ngành</option>
            {majors.map(m => (
              <option key={m._id} value={m._id}>{m.name} ({faculties.find(f => f._id === m.facultyId)?.name})</option>
            ))}
          </select>
        </div>
        <div>
          <Label>Giảng viên</Label>
          <select multiple value={form.teacherIds} onChange={(e) => setForm({ ...form, teacherIds: Array.from(e.target.selectedOptions, o => o.value) })} className="w-full border p-2 rounded">
            {filteredTeachers.map(t => <option key={t._id} value={t._id}>{t.fullName}</option>)}
          </select>
        </div>
        <div className="flex justify-end space-x-2">
          <Button type="submit">{editingId ? "Cập nhật" : "Thêm mới"}</Button>
          <Button type="button" variant="outline" onClick={() => setOpen(false)}>Hủy</Button>
        </div>
      </form>
    </DialogContent>
  );
}
