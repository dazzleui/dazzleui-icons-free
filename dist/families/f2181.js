import {createElement} from "react";
import {LinearCommunicationMailCheck} from "../icons/LinearCommunicationMailCheck.js";
const styles={linear:LinearCommunicationMailCheck};
function MailCheck({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailCheck};
