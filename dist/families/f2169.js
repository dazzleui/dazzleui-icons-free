import {createElement} from "react";
import {LinearCommunicationInboxPlus} from "../icons/LinearCommunicationInboxPlus.js";
const styles={linear:LinearCommunicationInboxPlus};
function InboxPlus({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {InboxPlus};
