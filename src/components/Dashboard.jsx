import "./Dashboard.css";
import { icons } from "./icons";
import { useState } from "react";
import "./icons.css";
export default function DashBoard() {
    const [count, setCount] = useState(0);
    return (
        <>
            <div className="dashboard">
                <div className="catalog row1">
                    <Card title={"CATALOG ALL WORKS"} icon={icons.dashboard} count={count} />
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
                         <div><img src="/xs.png" alt="" className="artwork"/></div>
                         <div>Name</div>
                         <div>Gradient from cornor</div>
                         <div>Sliver print photo</div>
                         <div>240 * 180 mm</div>
                         <div>w0001</div>
                       </div>
                        <div className="cardcontent_row">
                         <div><img src="/logo512.png" alt="" className="artwork"/></div>
                         <div>Name</div>
                         <div>Gradient from cornor</div>
                         <div>Sliver print photo</div>
                         <div>240 * 180 mm</div>
                         <div>w0001</div>
                       </div>
                        <div className="cardcontent_row">
                         <div><img src="/logo512.png" alt="" className="artwork"/></div>
                         <div>Name</div>
                         <div>Gradient from cornor</div>
                         <div>Sliver print photo</div>
                         <div>240 * 180 mm</div>
                         <div>w0001</div>
                       </div>
                    </div>

                </div>
                <div className="row1">
                    <Card title={"GROUP OF WORK"} icon={icons.bookmark} count={count} />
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
                <div className="row2">
                    <Card title={"SALES LATEST"} icon={icons.money} count={count} />
                    <div className="cardcontent">
                         <div className="cardcontent_row">
                            <div>one</div>
                            <div>two</div>
                            <div>three</div>
                        </div>
                        <div className="cardcontent_row">
                            <div>Gradient from cornor</div>
                            <div>some art Musem</div>
                            <div>2250 usd</div>
                        </div>
                         <div className="cardcontent_row">
                            <div>Gradient from cornor</div>
                            <div>some art Musem</div>
                            <div>2250 usd</div>
                        </div>
                         <div className="cardcontent_row">
                            <div>A Trinagle</div>
                            <div>some art Musem</div>
                            <div>2250 usd</div>
                        </div>




                    </div>
                </div>

                <div className="row2">
                    <Card title={"COmmissions ongoing"} icon={icons.transfer} count={count} />
                    <div className="cardcontent">
                        <div className="cardcontent_row">
                            <div>one</div>
                            <div>two</div>
                            <div>three</div>
                        </div>
                        <div className="cardcontent_row">
                            <div>Gradient from cornor</div>
                            <div>some art Musem</div>
                            <div>2250 usd</div>
                        </div>



                    </div>
                </div>
                <div className="row2">
                    <Card title={"In collection"} icon={icons.heart} count={count} />
                    <div className="cardcontent">
                        <div className="cardcontent_row">
                            <div>one</div>
                            <div>two</div>
                           
                        </div>
                        <div className="cardcontent_row">
                            <div>Gradient from cornor</div>
                            <div>some art Musem</div>
                           
                        </div>


                    </div>
                </div>
                <div className="row3">
                    <Card title={"IN EXHIBITION"} icon={icons.transfer} count={count} />
                    <div className="cardcontent">
                         <div className="cardcontent_row">
                            <div>one</div>
                            <div>two</div>
                            <div>three</div>
                        </div>
                        <div className="cardcontent_row">
                            <div>Gradient from cornor</div>
                            <div>some art Musem</div>
                            <div>2250 usd</div>
                        </div>

                    </div>
                </div>

                <div className="row3">
                    <Card title={"client"} icon={icons.profile} count={count} />
                    <div className="cardcontent">
                               <div className="cardcontent_row">
                            <div>one</div>
                            <div>two</div>
                          
                        </div>
                        <div className="cardcontent_row">
                            <div>Gradient from cornor</div>
                            <div>some art Musem</div>
                            
                        </div>
                    </div>
                </div>
                <div className="row3">
                    <Card />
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
function Card({ title, icon, count }) {
    return (
        <>
            <div className="dheader">
                <div>{icon}</div>
                <div className="x">{title}</div>
                <div className="x">{count}</div>
                <div className="x">+</div>
            </div>
        </>
    )
}