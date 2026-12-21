import {createElement} from "react";
import {LinearCommunicationInboxArrowRight} from "../icons/LinearCommunicationInboxArrowRight.js";
const styles={linear:LinearCommunicationInboxArrowRight};
function InboxArrowRight({size=24,variant="linear",...props}){
 const Component=Object.prototype.hasOwnProperty.call(styles,variant)?styles[variant]:styles.linear;
 return createElement(Component,{width:size,height:size,...props});
}
export {InboxArrowRight};
