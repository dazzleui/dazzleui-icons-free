import {createElement} from "react";
import {LinearCommunicationInboxAlt2} from "../icons/LinearCommunicationInboxAlt2.js";
const styles={linear:LinearCommunicationInboxAlt2};
function InboxAlt2({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {InboxAlt2};
