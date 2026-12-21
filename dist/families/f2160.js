import {createElement} from "react";
import {LinearCommunicationInboxArrowDown} from "../icons/LinearCommunicationInboxArrowDown.js";
const styles={linear:LinearCommunicationInboxArrowDown};
function InboxArrowDown({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {InboxArrowDown};
