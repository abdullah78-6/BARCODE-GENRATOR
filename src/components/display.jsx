import { useContext } from "react";
import styles from "./display.module.css";
import { Helper } from "../store/main-content";
import Barcode from "react-barcode";
import {QRCodeCanvas} from "qrcode.react";
function Dis(){
    const{Show,Download,data,barcodeimg}=useContext(Helper);
    return <div className={styles.main}>
    <h1 className={styles.h1}>HERE IS YOUR QRCODE </h1>
    <div className={styles.main2}>
 
        <input type="text"placeholder="enter-data"required ref={data} className={styles.in1}/>
        <button className={styles.btn1} onClick={Show }>GENRATE</button>
        <button className={styles.btn2} onClick={Download}>DOWNLOAD</button>
           
    
    </div>
    
    {barcodeimg &&
    <QRCodeCanvas value={barcodeimg} className={styles.img}/>
    }
  
    </div>

}
export default Dis;