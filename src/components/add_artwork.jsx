import "./add_artwork.css";
import { useRef } from "react";
import {save} from "../database";

export default function AddArtwork(type="artworks") {
    const fromdata=useRef(null);
    function saveData(e){
        e.preventDefault();
        const form=fromdata.current;
        const data={
            "title":form.title.value,
            "artworkType":form.artworkType.value,
            "width":form.width.value,
            "height":form.height.value,
            "artworkCategory":form.artworkCategory.value,
            "medium":form.medium.value,
            "yearcreated":form.yearCreated.value,
            // "article":form.article.files[0]
        }
        save(data,type);
        

    }
    return (
        <>
            <form className="addartwork" ref={fromdata}>
                <div className="formheader">Art Work information</div>

                <div className="formrow">
                    <div className="formcol">

                        <div className="formData">
                            <label htmlFor="title">Title</label>
                            <input type="text" name="title" id="title" />
                        </div>

                        <div className="formData">
                            <label htmlFor="artworkType">Artwork Type</label>
                            <input type="text" name="artworkType" id="artworkType" />
                        </div>

                        <div className="formData">
                            <label htmlFor="dimensions">Dimensions</label>
                            <span id="dims">
                                {/* <input type="text" id="dimensionsLabel" /> */}
                                <input type="number" id="width" />
                                *
                                <input type="number" id="height" />
                                <select id="unit">
                                    <option value="mm">mm</option>
                                    <option value="cm">cm</option>
                                </select>
                            </span>
                        </div>

                    </div>
                           <div id="line"></div>
                    <div className="formcol">

                        <div className="formData">
                            <label htmlFor="artworkCategory">Artwork Type</label>
                            <input type="text" name="artworkCategory" id="artworkCategory" />
                        </div>

                        <div className="formData">
                            <label htmlFor="medium">Medium</label>
                            <input type="text" name="medium" id="medium" />
                        </div>

                        <div className="formData">
                            <label htmlFor="yearCreated">Year Created</label>
                            <input type="date" name="yearCreated" id="yearCreated" />
                        </div>
                    </div>

                </div>
                 
                <div className="footertitle">Upload your file</div>
                <div className="formfooter">
                    
                    <div className="formfooter_input">
                        <p>Drag and Drop your file here</p>
                        <input type="file"   name="article" accept="image/*" />
                    </div>
                </div>
                <div id="artworkcreate">
                        <button type="submit" onClick={saveData}>Add Artwork</button>
                </div>
                
            </form>
        </>
    );
}