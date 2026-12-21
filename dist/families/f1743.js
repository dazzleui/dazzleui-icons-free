import {createElement} from "react";
import {LinearAlertWindWarning} from "../icons/LinearAlertWindWarning.js";
const styles={linear:LinearAlertWindWarning};
function WindWarning({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {WindWarning};
