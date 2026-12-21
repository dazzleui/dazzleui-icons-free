import {createElement} from "react";
import {LinearCommunicationInbox} from "../icons/LinearCommunicationInbox.js";
const styles={linear:LinearCommunicationInbox};
function Inbox({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {Inbox};
