import {createElement} from "react";
import {LinearCommunicationMailAlt} from "../icons/LinearCommunicationMailAlt.js";
const styles={linear:LinearCommunicationMailAlt};
function MailAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailAlt};
