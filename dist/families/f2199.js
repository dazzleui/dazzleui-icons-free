import {createElement} from "react";
import {LinearCommunicationMailPencil} from "../icons/LinearCommunicationMailPencil.js";
const styles={linear:LinearCommunicationMailPencil};
function MailPencil({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailPencil};
