import {createElement} from "react";
import {LinearCommunicationInboxExclamation} from "../icons/LinearCommunicationInboxExclamation.js";
const styles={linear:LinearCommunicationInboxExclamation};
function InboxExclamation({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {InboxExclamation};
