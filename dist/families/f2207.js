import {createElement} from "react";
import {LinearCommunicationMailboxAlt} from "../icons/LinearCommunicationMailboxAlt.js";
const styles={linear:LinearCommunicationMailboxAlt};
function MailboxAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {MailboxAlt};
