import {createElement} from "react";
import {LinearCommunicationInboxAlt} from "../icons/LinearCommunicationInboxAlt.js";
const styles={linear:LinearCommunicationInboxAlt};
function InboxAlt({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {InboxAlt};
