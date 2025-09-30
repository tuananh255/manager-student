import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import TeacherForm from "../../components/admin/FormTeacher";

export default function TeacherEdit() {
  const { id } = useParams();
  const [teacher, setTeacher] = useState(null);
  
 useEffect(() => {
  axios.get(`http://localhost:5000/api/teachers/${id}`)
    .then(res => {
      const teacherData = {
        id: res.data._id,
        teacherCode: res.data.teacherCode,
        fullName: res.data.fullName,
        dob: res.data.dob ? res.data.dob.substring(0, 10) : "",
        gender: res.data.gender,
        address: res.data.address,
        degree: res.data.degree,
        facultyId: res.data.facultyId?._id,
        majorIds: res.data.majorIds?.map(m => m._id) || [],
        username: res.data.userId?.username || "",
        email: res.data.userId?.email || "",
        phone: res.data.userId?.phone || "",
        password: "",
      };
      setTeacher(teacherData);
    })
    .catch(err => console.error(err));
}, [id]);



  if (!teacher) return <p>Đang tải...</p>;

  return (
    <div className="p-6">
      <TeacherForm
        defaultValues={teacher}
        faculties={[]} majors={[]}
        onSave={(data) => console.log("Save:", data)}
        onCancel={() => console.log("Cancel")}
      />
    </div>
  );
}
