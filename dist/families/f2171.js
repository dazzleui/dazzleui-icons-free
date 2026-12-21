import {createElement} from "react";
import {LinearCommunicationInboxXmark} from "../icons/LinearCommunicationInboxXmark.js";
const styles={linear:LinearCommunicationInboxXmark};
function InboxXmark({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {InboxXmark};
