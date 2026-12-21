import {createElement} from "react";
import {LinearCommunicationInboxAlt1} from "../icons/LinearCommunicationInboxAlt1.js";
const styles={linear:LinearCommunicationInboxAlt1};
function InboxAlt1({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {InboxAlt1};
