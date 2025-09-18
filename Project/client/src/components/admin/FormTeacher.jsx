import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function TeacherForm({ faculties, majors, defaultValues, onSave, onCancel }) {
  const [form, setForm] = useState({
    teacherCode: "",
    fullName: "",
    dob: "",
    gender: "",
    address: "",
    phone: "",
    email: "",
    degree: "",
    facultyId: "",
    majorIds: [],
  });

  useEffect(() => {
    if (defaultValues) {
      setForm({
        ...form,
        ...defaultValues,
        dob: defaultValues.dob ? defaultValues.dob.split("T")[0] : "",
        majorIds: defaultValues.majorIds?.map(m => m._id) || [],
        facultyId: defaultValues.facultyId?._id || "",
      });
    }
  }, [defaultValues]);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(form);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
      <div><Label>Mã giảng viên</Label><Input value={form.teacherCode} onChange={e => setForm({ ...form, teacherCode: e.target.value })} required/></div>
      <div><Label>Họ và tên</Label><Input value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} required/></div>
      <div><Label>Ngày sinh</Label><Input type="date" value={form.dob} onChange={e => setForm({ ...form, dob: e.target.value })}/></div>
      <div>
        <Label>Giới tính</Label>
        <Select value={form.gender} onValueChange={v => setForm({ ...form, gender: v })}>
          <SelectTrigger><SelectValue placeholder="Chọn giới tính"/></SelectTrigger>
          <SelectContent>
            <SelectItem value="male">Nam</SelectItem>
            <SelectItem value="female">Nữ</SelectItem>
            <SelectItem value="other">Khác</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div><Label>Địa chỉ</Label><Input value={form.address} onChange={e => setForm({ ...form, address: e.target.value })}/></div>
      <div><Label>Điện thoại</Label><Input value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}/></div>
      <div><Label>Email</Label><Input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}/></div>
      <div><Label>Học vị</Label><Input value={form.degree} onChange={e => setForm({ ...form, degree: e.target.value })}/></div>
      <div>
        <Label>Khoa</Label>
        <Select value={form.facultyId} onValueChange={v => setForm({ ...form, facultyId: v })}>
          <SelectTrigger><SelectValue placeholder="Chọn khoa"/></SelectTrigger>
          <SelectContent>
            {faculties.map(f => <SelectItem key={f._id} value={f._id}>{f.name}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div>
        <Label>Ngành phụ trách</Label>
        <select multiple value={form.majorIds} onChange={e => setForm({ ...form, majorIds: Array.from(e.target.selectedOptions, o => o.value) })} className="w-full border p-2 rounded">
          {majors.map(m => <option key={m._id} value={m._id}>{m.name}</option>)}
        </select>
      </div>
      <div className="flex justify-end space-x-2">
        <Button type="submit">Lưu</Button>
        <Button type="button" variant="outline" onClick={onCancel}>Hủy</Button>
      </div>
    </form>
  );
}
