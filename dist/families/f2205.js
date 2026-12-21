import {createElement} from "react";
import {LinearCommunicationMailXmark} from "../icons/LinearCommunicationMailXmark.js";
const styles={linear:LinearCommunicationMailXmark};
function MailXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailXmark};
