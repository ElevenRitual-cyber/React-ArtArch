import { db, storage } from "./firebase";
import { collection, addDoc, getCountFromServer, getDocs } from "firebase/firestore";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export async function save(data,cname) {
  try {
    const docRef = await addDoc(
      collection(db, cname),
      data
    );

    console.log("saved with ID", docRef.id);
    alert("saved with ID " + docRef.id);

  } catch (error) {
    console.log(error);
    alert(error.message);
  }
}
export async function counts(cname){
    const col1=collection(db,cname);
    const snapshot =await getCountFromServer(col1);
    return snapshot.data().count;
}
export async function getAll(cname){
  const snapshot=await getDocs(collection(db,cname));
  const data=snapshot.docs.map((doc)=>({
    id:doc.id,
    ...doc.data()
  }))
  return data;
}