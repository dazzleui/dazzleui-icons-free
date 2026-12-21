import {createElement} from "react";
import {LinearMedicalHealthVirusCovid19} from "../icons/LinearMedicalHealthVirusCovid19.js";
const styles={linear:LinearMedicalHealthVirusCovid19};
function VirusCovid19({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {VirusCovid19};
