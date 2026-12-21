import {createElement} from "react";
import {LinearAlertInformation} from "../icons/LinearAlertInformation.js";
const styles={linear:LinearAlertInformation};
function Information({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Information};
