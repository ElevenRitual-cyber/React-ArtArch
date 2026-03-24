import "./catalog.css"
import ListView from "./ListView"

export default function Catalog() {
    return (
        <>
            <div className="catalog">
                <div>List</div>
                <div>Raster</div>
            </div>
            <ListView />
        </>
    )
}
