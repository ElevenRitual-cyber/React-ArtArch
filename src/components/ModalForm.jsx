import "./modalForm.css";
import { useRef } from "react";
import { save } from "../database";
import { counts } from "../database";
export default function ModelForm({type,ssetCount}) {

  const formRef = useRef();
  function handle(e) {
    e.preventDefault();
    
    const form = formRef.current;

  //  let data = {
  //     "artwork": form.artwork.value,
  //     "owner": form.owner.value
  //   }
  //   console.log(data);
  //   save(data,type);
   const data = new FormData(form);
   const obj = Object.fromEntries(data.entries());
   console.log(obj);
   save(obj,type);
  }
  switch (type) {

    case "sale":
      return (
        <form ref={formRef}>
          <div className="form">
            <div className="row">
              <p>Artwork</p>
              <input type="text" name="artwork"/>
            </div>
            <div className="row">
              <p>Buyer</p>
              <input type="text" name="buyer"/>
            </div>
            <div className="row">
              <p>Price</p>
              <input type="number" name="price"/>
            </div>
            <button type="submit" id="modelSubmit" onClick={handle}>Submit</button>
          </div>
        </form>
      );

    case "commission":
      return (
        <form ref={formRef}>
          <div className="form">
            <div className="row">
              <p>Project Title</p>
              <input type="text" name="project"/>
            </div>
            <div className="row">
              <p>Client Name</p>
              <input type="text" name="client"/>
            </div>
            <div className="row">
              <p>Commission Price</p>
              <input type="number" name="commission"/>
            </div>
            <button type="submit" id="modelSubmit" onClick={handle}>Submit</button>
          </div>
        </form>
      );

    case "client":
      return (
        <form ref={formRef}>
          <div className="form">
            <div className="row" >
              <p>Client</p>
              <input type="text" name="client"/>
            </div>
            <div className="row">
              <p>Country</p>
              <input type="text" name="country"/>
            </div>
            <button type="submit" id="modelSubmit" onClick={handle}>Submit</button>
          </div>
        </form>
      );

    case "exh":
      return (
        <form ref={formRef}>
          <div className="form">
            <div className="row">
              <p>Artwork</p>
              <input type="text" name="artwork"/>
            </div>
            <div className="row">
              <p>Genre</p>
              <input type="text"  name="genre"/>
            </div>
            <div className="row">
              <p>Exhibition Name</p>
              <input type="text" name="exhname"/>
            </div>
            <button type="submit" id="modelSubmit" onClick={handle}>Submit</button>
          </div>
        </form>
      );

    case "collection":
      return (
        <form ref={formRef}>
          <div className="form">
            <div className="row">
              <p>Artwork</p>
              <input type="text" name="artwork" />
            </div>
            <div className="row">
              <p>Owner</p>
              <input type="text" name="owner" />
            </div>
            <button type="submit" id="modelSubmit" onClick={handle}>Submit</button>
          </div>
        </form>
      );

    default:
      return null;
  }
}