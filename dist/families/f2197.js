import {createElement} from "react";
import {LinearCommunicationMailOpenXmark} from "../icons/LinearCommunicationMailOpenXmark.js";
const styles={linear:LinearCommunicationMailOpenXmark};
function MailOpenXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailOpenXmark};
