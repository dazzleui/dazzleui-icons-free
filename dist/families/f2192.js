import {createElement} from "react";
import {LinearCommunicationMailOpenCheck} from "../icons/LinearCommunicationMailOpenCheck.js";
const styles={linear:LinearCommunicationMailOpenCheck};
function MailOpenCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailOpenCheck};
