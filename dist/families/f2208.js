import {createElement} from "react";
import {LinearCommunicationMailbox} from "../icons/LinearCommunicationMailbox.js";
const styles={linear:LinearCommunicationMailbox};
function Mailbox({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Mailbox};
