import {createElement} from "react";
import {LinearCommunicationInboxArrowUp} from "../icons/LinearCommunicationInboxArrowUp.js";
const styles={linear:LinearCommunicationInboxArrowUp};
function InboxArrowUp({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {InboxArrowUp};
