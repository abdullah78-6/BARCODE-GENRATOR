import { createContext, useRef, useState } from "react";
import Barcode from "react-barcode";
export const Helper=createContext();
export function Gives({children}){
    let data=useRef();
    

    let[barcodeimg,setbarcodeimg]=useState();
    function Show(){
        console.log("genrated");
        
        if(data.current.value===""){
            alert("PLEASE ENTER THE DATA ");
        }
        console.log(data.current.value);
        setbarcodeimg(data.current.value);
        
    }

    function Download(){
        if(!data.current.value || !barcodeimg){
            alert ("PLEASE GENRATE A QR-CODE");
            return ;
        }
        else{
       const canvas=document.querySelector("canvas");
       if(!canvas){
        alert("QR CODE NOT FOUND ");
        return ;
       }
       const pngurl=canvas.toDataURL("images/png");
       const link=document.createElement("a");
       link.href=pngurl;
       link.download="qrcode.png";
       document.body.appendChild(link);
       link.click();
       document.body.removeChild(link);

        }
          

    }


    return <>
    <Helper.Provider value={{Show,Download,data,barcodeimg}}>
        {children}

    </Helper.Provider>
    </>
}