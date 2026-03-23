import "./Dashboard.css";
import { icons } from "./icons";
import { useState, useEffect, use } from "react";
import { data, useNavigate } from "react-router-dom";
import "./icons.css";
import { counts } from "../database";
import Modal from "./Modal";
import ModelForm from "./ModalForm";
import { getAll } from "../database";

export default function DashBoard() {
    // Hey here we will we using useStates
    const [grpwork, setGrpwork] = useState([]);
    const [commission, setCommission] = useState([]);
    const [coldata, setCol] = useState([]);
    const [sale, setSale] = useState([]);
    const [client, setClient] = useState([]);
    const [exh, setExh] = useState([]);
   


    return (
        <>
            <div className="dashboard">
                <div className="catalog row1">
                    <Card title={"CATALOG ALL WORKS"} icon={icons.dashboard} cname={"artworks"} setData={setCol} />
                    <div className="cardcontent">
                        <div className="cardcontent_row">
                            <div>one</div>
                            <div>two</div>
                            <div>three</div>
                            <div>four</div>
                            <div>five</div>
                            <div>six</div>
                        </div>
                        {/* here data will be displayed from Database */}
                        <div className="cardcontent_row">
                            <div><img src="/xs.png" alt="" className="artwork" /></div>
                            <div>Name</div>
                            <div>Gradient from cornor</div>
                            <div>Sliver print photo</div>
                            <div>240 * 180 mm</div>
                            <div>w0001</div>
                        </div>
                        <div className="cardcontent_row">
                            <div><img src="/logo512.png" alt="" className="artwork" /></div>
                            <div>Name</div>
                            <div>Gradient from cornor</div>
                            <div>Sliver print photo</div>
                            <div>240 * 180 mm</div>
                            <div>w0001</div>
                        </div>
                        <div className="cardcontent_row">
                            <div><img src="/logo512.png" alt="" className="artwork" /></div>
                            <div>Name</div>
                            <div>Gradient from cornor</div>
                            <div>Sliver print photo</div>
                            <div>240 * 180 mm</div>
                            <div>w0001</div>
                        </div>
                    </div>

                </div>
                <div className="row1">
                    <Card title={"GROUP OF WORK"} icon={icons.bookmark} cname={"grpwork"} setData={setGrpwork} />
                    <div className="cardcontent">
                        {/* <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div> */}
                        {/* content will go here and we have not added any  field in 
                        the ModelForm.jsx */}
                        {/* {
                            grpwork.map((data) =>(
                                <div className="work"> {data.work} </div>
                            ))
                        } */}



                    </div>
                </div>
                <div className="row2">
                    <Card title={"SALES LATEST"} icon={icons.money} cname={"sale"} setData={setSale} />
                    <div className="cardcontent">
                        <div className="cardcontent_row">
                            <div>Artwork</div>
                            <div>Buyer</div>
                            <div>Price</div>
                        </div>

                        {
                            sale.map((data) => (
                                <div className="cardcontent_row">
                                    <div>{data.artwork}</div>
                                    <div>{data.buyer}</div>
                                    <div>{data.price}</div>
                                </div>
                            ))
                        }




                    </div>
                </div>

                <div className="row2">
                    <Card title={"Commissions ongoing"} icon={icons.transfer} cname={"commission"} setData={setCommission} />
                    <div className="cardcontent">
                        <div className="cardcontent_row">
                            <div>Client</div>
                            <div>Project</div>
                            <div>Commission</div>
                        </div>
                        {
                            commission.map((data) => (
                                <div className="cardcontent_row">
                                    <div>{data.client}</div>
                                    <div>{data.project}</div>
                                    <div>{data.commission}</div>
                                </div>
                            ))
                        }



                    </div>
                </div>
                <div className="row2">
                    <Card title={"In collection"} icon={icons.heart} cname={"collection"} setData={setCol} />
                    <div className="cardcontent">
                        <div className="cardcontent_row">
                            <div>Artwork</div>
                            <div>Owner</div>
                        </div> 
                         <div className="cardcontent_row">
                            <div>Gradient from cornor</div>
                            <div>some art Musem</div>
                        </div>
                        {coldata.map((data) => (
                            <div className="cardcontent_row">
                                <div>
                                    {data.artwork}
                                </div>
                                <div>
                                    {data.owner}
                                </div>
                            </div>
                        ))}
                      


                    </div>
                </div>
                <div className="row3">
                    <Card title={"IN EXHIBITION"} icon={icons.transfer} cname={"exh"} setData={setExh} />
                    <div className="cardcontent">
                        <div className="cardcontent_row">
                            <div>one</div>
                            <div>two</div>
                            <div>three</div>
                        </div>

                        {
                            exh.map((data) => (
                                <div className="cardcontent_row">
                                    <div>{data.artwork}</div>
                                    <div>{data.genre}</div>
                                    <div>{data.exhname}</div>
                                </div>

                            ))
                        }

                    </div>
                </div>

                <div className="row3">
                    <Card title={"client"} icon={icons.profile} cname={"client"} setData={setClient} />
                    <div className="cardcontent">
                        <div className="cardcontent_row">
                            <div>Client</div>
                            <div>Country</div>

                        </div>

                        {
                            client.map((data) => (
                                <div className="cardcontent_row">
                                    <div>{data.client}</div>
                                    <div>{data.country}</div>

                                </div>

                            ))
                        }
                    </div>
                </div>
                <div className="row3">
                    <Card title={"fsddfs"} cname={'adsf'} icon={icons.profile} setData={setCol} />
                    <div className="cardcontent">
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>
                        <div className="work">Conceptual Drawing</div>


                    </div>
                </div>

            </div>
        </>

    )
}
function Card({ title, icon, cname, setData }) {
    // alert(cname);

    const [count, setCount] = useState(0);
    const [showModal, setShowModal] = useState(false);


    useEffect(() => {
        setCount(counts(cname));
        // cname ko sahi se dena brahhh
        // error maar lega nhi to
        const docs = getAll(cname);
        docs.then(
            doc => {
                setData(doc);
                console.log(doc);

            }
        ).catch((e) => {
            console.log(e);
        })
       

    }, []);

    function addArtwork() {
        setShowModal(true);
    }

    function closeModal() {
        setShowModal(false);
    }

    return (
        <>
            <div className="dheader">
                <div>{icon}</div>
                <div className="x">{title}</div>
                <div className="x">{count}</div>
                <div className="x" onClick={addArtwork}>+</div>
            </div>
            {showModal && (
                <Modal onClose={closeModal}>

                    <ModelForm type={cname} ssetCount={setCount} />
                </Modal>
            )}
        </>
    );
}
