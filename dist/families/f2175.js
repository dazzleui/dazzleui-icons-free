import {createElement} from "react";
import {LinearCommunicationMailAlt3} from "../icons/LinearCommunicationMailAlt3.js";
const styles={linear:LinearCommunicationMailAlt3};
function MailAlt3({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailAlt3};
