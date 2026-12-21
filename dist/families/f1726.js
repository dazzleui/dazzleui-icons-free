import {createElement} from "react";
import {LinearAlertInformationAlt} from "../icons/LinearAlertInformationAlt.js";
const styles={linear:LinearAlertInformationAlt};
function InformationAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {InformationAlt};
